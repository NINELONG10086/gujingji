import { assetUrl } from '../../utils/assets.js';
import { escapeHtml } from '../../utils/html.js';
import { FoxThreadState } from './foxThread/foxThreadState.js';
import { FoxThreadPointer } from './foxThread/foxThreadPointer.js';
import {
  VIEW,
  ROPE_ORDER,
  GUIDES,
  createRopeRuntime,
  buildRopeCurves,
  getRopeEnds,
  getActiveHandles,
  getRopePhaseInfo,
  nearestPointOnSamples,
  distance,
  computeBridges,
} from './foxThread/foxThreadRopes.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

const NUMERALS = ['一', '二', '三', '四', '五'];

/**
 * 跳过时每句按 4 字/秒自动停留。
 * 标点也计入字符数；没有额外的最短/最长兜底，避免偏离 4 字/秒。
 */
function dialoguePauseMs(text) {
  const chars = Array.from(String(text ?? '').replace(/\s+/g, '')).length;
  return (chars / 4) * 1000;
}

const TARGET_LABELS = {
  huashan: '拖到这里',
  chen: '穿环后拖到这里',
  chai: ['拉大绳环', '拖到这里'],
  li: '沿逆路抽回',
  yingwu: ['固定', '拉到这里', '拉开解结'],
};

const HANDLE_LABELS = {
  free: '线头',
  loop: '绳环',
  left: '这一端',
  right: '另一端',
  knot: '中心结',
};

const EXIT_ICONS = {
  branch: `
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M32 58C32 46 30 34 19 22M32 40c8-4 12-13 11-25M31 30c-6-6-14-8-22-6" />
      <path d="M19 22l-9 2M19 22l1-10M43 15l-8-4M43 15l7-2M9 24l-5 6M9 24l-5-4M31 30l-7 8" />
    </svg>`,
  bow: `
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="25" />
      <text x="32" y="41" text-anchor="middle">拜</text>
    </svg>`,
  cup: `
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M15 22h34l-4 16c-2 8-7 12-13 12s-11-4-13-12z" />
      <path d="M15 27c-8 1-10 12 2 14M22 55h20M32 50v5" />
      <path d="M24 14c-3-4 3-6 0-10M40 14c-3-4 3-6 0-10" />
    </svg>`,
  hairpin: `
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M9 48L52 16" />
      <circle cx="51" cy="17" r="7" />
      <path d="M44 18l-5 5M47 23l-5 5M45 14l5-4M44 32c-8 4-14 3-18 0" />
    </svg>`,
  mirrorBox: `
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M11 27h42v25H11zM11 34h42" />
      <path d="M20 27c0-10 6-16 12-16s12 6 12 16" />
      <circle cx="32" cy="44" r="5" />
    </svg>`,
};

function createSvgElement(tag, attributes = {}) {
  const element = document.createElementNS(SVG_NS, tag);
  for (const [name, value] of Object.entries(attributes)) {
    element.setAttribute(name, String(value));
  }
  return element;
}

function clonePoint(point) {
  return { x: point.x, y: point.y };
}

function clampToView(point) {
  return {
    x: Math.max(12, Math.min(VIEW.width - 12, point.x)),
    y: Math.max(12, Math.min(VIEW.height - 12, point.y)),
  };
}

function wait(ms) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

/**
 * 千岁老狸「解线」。
 *
 * 1. 镜中老狸被五根红绳缠住：点击「帮她解开红绳」进入独立解绳。
 * 2. 解绳区没有狐狸：浅色桌面上五根各自的完整红绳，前一根的绳环压住后一根的自由端。
 * 3. 每解开一根，进入对应旧梦；旧梦里可点三处人物/旧物看对白，三处看完才能收束。
 * 4. 五线尽解后回到老狸，狐形化人形，随后散去。
 */
export function mountFoxThreadGame({
  container,
  definition,
  audio = null,
  setFeedback,
  setProgress,
  onSolved,
  finishSkipped,
}) {
  const identities = definition.identities ?? [];
  const total = identities.length;
  const state = new FoxThreadState(identities);
  const initialRuntime = createRopeRuntime();
  let runtime = createRopeRuntime();

  let root = null;
  let captureRoot = null;
  let railSteps = new Map();
  let railInstructionEl = null;
  let tiedEl = null;
  let tiedButton = null;
  let tangleEl = null;
  let memoryEl = null;
  let finalEl = null;
  let ropeSvg = null;
  let baseGroup = null;
  let endsGroup = null;
  let bridgeGroup = null;
  let guideGroup = null;
  let handleGroup = null;
  let ropeEls = new Map();
  let pointerController = null;

  let mode = 'tied';
  let busy = false;
  let destroyed = false;
  let activeMemory = null;
  let memoryTasks = new Set();
  let currentDialogue = null;
  let autoSkipping = false;
  let drag = null;

  let manualOpenTimer = 0;
  let manualExitTimer = 0;
  let finalTimer = 0;

  const setProgressSafe = (text) => setProgress?.(text);
  const setFeedbackSafe = (text, tone = 'neutral') => setFeedback?.(text, tone);

  function setImmersive(active) {
    captureRoot?.classList.toggle('is-fox-immersive', Boolean(active));
  }

  function clearManualTimers() {
    window.clearTimeout(manualOpenTimer);
    window.clearTimeout(manualExitTimer);
    window.clearTimeout(finalTimer);
    manualOpenTimer = 0;
    manualExitTimer = 0;
    finalTimer = 0;
  }

  function doneCount() {
    return state.ropes.filter((rope) => rope.status === 'done').length;
  }

  function identityNumber(identity) {
    return NUMERALS[identities.indexOf(identity)] ?? String(identities.indexOf(identity) + 1);
  }

  function currentMemoryTasks() {
    return activeMemory?.tasks ?? [];
  }

  function refreshActiveInstruction() {
    const active = state.activeRope;
    if (!active) return;
    const info = getRopePhaseInfo(active.id, active.phase);
    if (railInstructionEl) railInstructionEl.textContent = info.hint;
  }

  function announceActive() {
    const active = state.activeRope;
    const identity = state.activeIdentity;
    if (!active || !identity || mode !== 'tangle' || busy || autoSkipping) return;
    refreshActiveInstruction();
    setFeedbackSafe(getRopePhaseInfo(active.id, active.phase).hint, 'neutral');
  }

  function refreshRail() {
    const activeIndex = state.activeIndex;
    railSteps.forEach((element, id) => {
      const rope = state.getRope(id);
      if (!rope) return;
      element.classList.toggle('is-active', rope.status === 'active');
      element.classList.toggle('is-done', rope.status === 'done');
      element.classList.toggle('is-locked', rope.status === 'locked');
      const mark = element.querySelector('[data-fox-step-mark]');
      if (mark) {
        mark.textContent =
          rope.status === 'done' ? '已解' : rope.status === 'active' ? '待解' : '未启';
      }
    });
    const header = root?.querySelector('[data-fox-count]');
    if (header) header.textContent = `第 ${Math.min(activeIndex + 1, total)} / ${total}`;
  }

  function updateTangleProgress() {
    if (mode === 'tangle') setProgressSafe(`红线 ${doneCount()} / ${total}`);
  }

  const baseMarkup = `
    <div class="fox-thread is-tied" data-fox-thread>
      <div class="fox-thread__shell">
        <aside class="fox-thread__rail" aria-label="五根红线">
          <p class="fox-thread__rail-eyebrow">五线缠身</p>
          <p class="fox-thread__rail-count" data-fox-count></p>
          <ol class="fox-thread__steps">
            ${identities
              .map(
                (identity, index) => `
                  <li
                    class="fox-thread__step${index === 0 ? ' is-active' : ' is-locked'}"
                    data-fox-step="${escapeHtml(identity.id)}"
                  >
                    <span class="fox-thread__step-no">${NUMERALS[index] ?? index + 1}</span>
                    <span class="fox-thread__step-name">${escapeHtml(identity.label)}</span>
                    <span class="fox-thread__step-mark" data-fox-step-mark>${
                      index === 0 ? '待解' : '未启'
                    }</span>
                  </li>`,
              )
              .join('')}
          </ol>
          <p class="fox-thread__rail-hint" data-fox-instruction></p>
        </aside>

        <div class="fox-thread__frame">
          <section class="fox-tied" data-fox-tied>
            <div class="fox-tied__mist" aria-hidden="true"></div>
            <img
              class="fox-tied__image"
              src="${escapeHtml(assetUrl(definition.tiedImage ?? 'assets/capture/fox/fox-tied.png'))}"
              alt="被五根红绳缠住的千岁老狸"
              draggable="false"
            />
            <div class="fox-tied__copy">
              <p class="fox-tied__eyebrow">千岁老狸 · 被缚</p>
              <p class="fox-tied__caption">${escapeHtml(
                definition.tiedCaption ?? '五根红线缠着她。每一根，都是她做过的一场人。',
              )}</p>
            </div>
            <button
              class="fox-tied__button"
              type="button"
              data-fox-untie
              aria-label="${escapeHtml(definition.tiedButtonLabel ?? '帮她解开红绳')}"
            >
              <span aria-hidden="true">解</span>
              ${escapeHtml(definition.tiedButtonLabel ?? '帮她解开红绳')}
            </button>
          </section>

          <div class="fox-thread__tangle" data-fox-tangle hidden>
            <div class="fox-thread__paper" aria-hidden="true"></div>
            <svg
              class="fox-thread__ropes"
              data-fox-ropes
              viewBox="0 0 ${VIEW.width} ${VIEW.height}"
              role="img"
              aria-label="五根各自独立的红绳，按住发亮的线头依次解线"
            >
              <defs>
                <marker
                  id="fox-thread-arrow"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="7"
                  markerHeight="7"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 0 L 10 5 L 0 10 z" />
                </marker>
              </defs>
              <g data-fox-bases></g>
              <g data-fox-ends></g>
              <g data-fox-bridges></g>
              <g data-fox-guides></g>
              <g data-fox-handles></g>
            </svg>
            <p class="fox-thread__tangle-caption">五根红绳 · 从外到内逐个解开</p>
          </div>

          <section class="fox-memory" data-fox-memory hidden></section>

          <section class="fox-final" data-fox-final hidden>
            <div class="fox-final__mist" aria-hidden="true"></div>
            <div class="fox-final__figures">
              <img
                class="fox-final__fox"
                src="${escapeHtml(assetUrl(definition.foxSprite ?? 'assets/objects/spirit-fox.png'))}"
                alt=""
                aria-hidden="true"
                draggable="false"
              />
              <img
                class="fox-final__human"
                src="${escapeHtml(assetUrl(definition.humanSprite ?? 'assets/objects/yingwu.png'))}"
                alt=""
                aria-hidden="true"
                draggable="false"
              />
            </div>
            <p class="fox-final__caption">${escapeHtml(
              definition.finalCaption ?? '五线尽解，她终于以人形散去。',
            )}</p>
          </section>
        </div>
      </div>
    </div>
  `;

  container.innerHTML = baseMarkup;

  root = container.querySelector('[data-fox-thread]');
  captureRoot = root.closest('.capture');
  railSteps = new Map(
    [...container.querySelectorAll('[data-fox-step]')].map((element) => [
      element.dataset.foxStep,
      element,
    ]),
  );
  railInstructionEl = container.querySelector('[data-fox-instruction]');
  tiedEl = container.querySelector('[data-fox-tied]');
  tiedButton = container.querySelector('[data-fox-untie]');
  tangleEl = container.querySelector('[data-fox-tangle]');
  memoryEl = container.querySelector('[data-fox-memory]');
  finalEl = container.querySelector('[data-fox-final]');
  ropeSvg = container.querySelector('[data-fox-ropes]');
  baseGroup = container.querySelector('[data-fox-bases]');
  endsGroup = container.querySelector('[data-fox-ends]');
  bridgeGroup = container.querySelector('[data-fox-bridges]');
  guideGroup = container.querySelector('[data-fox-guides]');
  handleGroup = container.querySelector('[data-fox-handles]');

  for (const ropeId of ROPE_ORDER) {
    const group = createSvgElement('g', { class: 'fox-thread__rope', 'data-fox-rope': ropeId });
    const glow = createSvgElement('path', { class: 'fox-thread__rope-glow' });
    const outline = createSvgElement('path', { class: 'fox-thread__rope-outline' });
    const fill = createSvgElement('path', { class: 'fox-thread__rope-fill' });
    const highlight = createSvgElement('path', { class: 'fox-thread__rope-highlight' });
    group.append(glow, outline, fill, highlight);
    baseGroup.append(group);
    ropeEls.set(ropeId, { group, glow, outline, fill, highlight });
  }

  function targetLabelFor(ropeId, phase) {
    const labels = TARGET_LABELS[ropeId];
    if (Array.isArray(labels)) return labels[phase] ?? labels[labels.length - 1] ?? '';
    return labels ?? '';
  }

  function guideMarkup(active) {
    if (!active) return '';
    const ropeId = active.id;
    const phase = active.phase ?? 0;
    const info = getRopePhaseInfo(ropeId, phase);
    let markup = '';

    if (info.guide?.path) {
      markup += `<path class="fox-thread__guide" d="${info.guide.path}" marker-end="url(#fox-thread-arrow)" />`;
    }

    if (ropeId === 'chen' && info.ring) {
      markup += `<circle class="fox-thread__ring-highlight" cx="${info.ring.x}" cy="${info.ring.y}" r="${
        info.ring.radius + 7
      }" />`;
    }

    if (info.loop) {
      markup += `<circle class="fox-thread__loop-target" cx="${info.loop.x}" cy="${info.loop.y}" r="${info.loop.radius}" />`;
      markup += `<text class="fox-thread__target-label" x="${info.loop.x}" y="${
        info.loop.y - info.loop.radius - 18
      }" text-anchor="middle">${escapeHtml(targetLabelFor(ropeId, phase))}</text>`;
    }

    if (info.target) {
      markup += `
        <g class="fox-thread__target-wrap">
          <circle class="fox-thread__target-halo" cx="${info.target.x}" cy="${info.target.y}" r="${info.target.radius}" />
          <circle class="fox-thread__target" cx="${info.target.x}" cy="${info.target.y}" r="${info.target.radius}" />
          <circle class="fox-thread__target-core" cx="${info.target.x}" cy="${info.target.y}" r="6" />
          <text class="fox-thread__target-label" x="${info.target.x}" y="${
            info.target.y - info.target.radius - 14
          }" text-anchor="middle">${escapeHtml(targetLabelFor(ropeId, phase))}</text>
        </g>`;
    }

    return markup;
  }

  function handlesMarkup(active) {
    if (!active) return '';
    const handles = getActiveHandles(active.id, active.phase ?? 0, runtime);
    return handles
      .map((handle) => {
        const label = HANDLE_LABELS[handle.id] ?? '线头';
        return `
          <g class="fox-thread__handle${handle.id === 'loop' ? ' is-loop' : ''}" data-fox-handle="${escapeHtml(
            handle.id,
          )}">
            <circle class="fox-thread__handle-hit" cx="${handle.x}" cy="${handle.y}" r="42" />
            <circle class="fox-thread__handle-pulse" cx="${handle.x}" cy="${handle.y}" r="25" />
            <circle class="fox-thread__handle-bead" cx="${handle.x}" cy="${handle.y}" r="11" />
            <text class="fox-thread__handle-label" x="${handle.x}" y="${handle.y + 50}" text-anchor="middle">${escapeHtml(
              label,
            )}</text>
          </g>`;
      })
      .join('');
  }

  function refreshEnds() {
    const fragment = document.createDocumentFragment();
    for (const ropeId of ROPE_ORDER) {
      const rope = state.getRope(ropeId);
      if (!rope || rope.status === 'done') continue;
      const ends = getRopeEnds(ropeId, runtime);
      const group = createSvgElement('g', {
        class: `fox-thread__rope-ends${state.isActive(ropeId) ? ' is-active' : ''}`,
        'data-fox-rope-ends': ropeId,
      });
      group.append(
        createSvgElement('circle', {
          class: 'fox-thread__rope-end',
          cx: ends.start.x,
          cy: ends.start.y,
          r: 8,
        }),
        createSvgElement('circle', {
          class: 'fox-thread__rope-end',
          cx: ends.end.x,
          cy: ends.end.y,
          r: 8,
        }),
      );
      fragment.append(group);
    }
    endsGroup.replaceChildren(fragment);
  }

  function refreshTangle() {
    const curves = buildRopeCurves(runtime);
    const doneIds = new Set(
      state.ropes.filter((rope) => rope.status === 'done').map((rope) => rope.id),
    );

    for (const ropeId of ROPE_ORDER) {
      const elements = ropeEls.get(ropeId);
      const curve = curves[ropeId];
      if (!elements || !curve) continue;
      elements.group.classList.toggle('is-active', state.isActive(ropeId));
      elements.group.classList.toggle('is-done', doneIds.has(ropeId));
      elements.glow.setAttribute('d', curve.path);
      elements.outline.setAttribute('d', curve.path);
      elements.fill.setAttribute('d', curve.path);
      elements.highlight.setAttribute('d', curve.path);
    }

    refreshEnds();

    const bridges = computeBridges(curves, doneIds);
    const bridgeFragment = document.createDocumentFragment();
    for (const bridge of bridges) {
      const group = createSvgElement('g', {
        class: 'fox-thread__bridge',
        'data-fox-bridge-top': bridge.topId,
      });
      group.append(
        createSvgElement('path', { class: 'fox-thread__bridge-gap', d: bridge.path }),
        createSvgElement('path', { class: 'fox-thread__bridge-shadow', d: bridge.path }),
        createSvgElement('path', { class: 'fox-thread__bridge-outline', d: bridge.path }),
        createSvgElement('path', { class: 'fox-thread__bridge-glow', d: bridge.path }),
        createSvgElement('path', { class: 'fox-thread__bridge-fill', d: bridge.path }),
        createSvgElement('path', { class: 'fox-thread__bridge-highlight', d: bridge.path }),
      );
      bridgeFragment.append(group);
    }
    bridgeGroup.replaceChildren(bridgeFragment);

    const active = state.activeRope;
    const canGuide = mode === 'tangle' && !busy && !autoSkipping && active;
    guideGroup.innerHTML = canGuide ? guideMarkup(active) : '';
    handleGroup.innerHTML = canGuide ? handlesMarkup(active) : '';
  }

  function showTiedMode() {
    mode = 'tied';
    busy = false;
    drag = null;
    tiedEl.hidden = false;
    tangleEl.hidden = true;
    memoryEl.hidden = true;
    finalEl.hidden = true;
    root.classList.add('is-tied');
    root.classList.remove('is-table', 'is-scene', 'is-autoskip');
    setImmersive(false);
    setProgressSafe(definition.initialProgress ?? '红线未解');
    setFeedbackSafe(definition.hint ?? '先替她解开缠身的红绳。', 'neutral');
    refreshRail();
  }

  function enterTableMode() {
    if (mode !== 'tied' || destroyed || autoSkipping) return;
    mode = 'tangle';
    busy = false;
    tiedEl.hidden = true;
    tangleEl.hidden = false;
    memoryEl.hidden = true;
    finalEl.hidden = true;
    root.classList.remove('is-tied', 'is-scene', 'is-autoskip');
    root.classList.add('is-table');
    setImmersive(false);
    audio?.click();
    refreshRail();
    refreshTangle();
    updateTangleProgress();
    announceActive();
  }

  function showTangleMode() {
    mode = 'tangle';
    busy = false;
    drag = null;
    tiedEl.hidden = true;
    tangleEl.hidden = false;
    memoryEl.hidden = true;
    finalEl.hidden = true;
    root.classList.add('is-table');
    root.classList.remove('is-tied', 'is-scene', 'is-autoskip');
    setImmersive(false);
    refreshRail();
    refreshTangle();
    updateTangleProgress();
    announceActive();
  }

  function hideMemoryScene() {
    memoryEl.hidden = true;
    activeMemory = null;
    memoryTasks = new Set();
    currentDialogue = null;
    mode = 'transition';
    setImmersive(false);
  }

  function refreshMemoryTaskUI() {
    if (!activeMemory || mode !== 'memory') return;
    const tasks = activeMemory.tasks ?? [];
    const done = memoryTasks.size;
    const allDone = done >= tasks.length;

    memoryEl.querySelectorAll('[data-fox-task]').forEach((button) => {
      button.classList.toggle('is-done', memoryTasks.has(button.dataset.foxTask));
    });

    const count = memoryEl.querySelector('[data-fox-task-count]');
    if (count) count.textContent = `${done} / ${tasks.length}`;

    const exitButton = memoryEl.querySelector('[data-fox-exit]');
    if (exitButton) {
      exitButton.disabled = !allDone;
      exitButton.classList.toggle('is-locked', !allDone);
      exitButton.setAttribute('aria-disabled', String(!allDone));
      const kicker = exitButton.querySelector('small');
      if (kicker) {
        kicker.textContent = allDone
          ? autoSkipping
            ? '系统收束'
            : '收束旧梦'
          : '看过三处旧梦';
      }
    }

    memoryEl.classList.toggle('is-all-tasks', allDone);
    if (allDone && !currentDialogue && !autoSkipping) {
      setFeedbackSafe('旧梦中的三处都看过了，可以收束它了。', 'neutral');
    }
  }

  function renderDialogue() {
    if (!memoryEl) return;
    const box = memoryEl.querySelector('[data-fox-dialogue]');
    if (!box) return;

    memoryEl.classList.toggle('is-dialogue', Boolean(currentDialogue));
    if (!currentDialogue) {
      box.hidden = true;
      return;
    }

    const line = currentDialogue.lines[currentDialogue.index] ?? { speaker: '', text: '' };
    const speakerEl = box.querySelector('[data-fox-speaker]');
    const textEl = box.querySelector('[data-fox-line]');
    const nextEl = box.querySelector('[data-fox-dialogue-next]');
    if (speakerEl) speakerEl.textContent = line.speaker ?? '';
    if (textEl) textEl.textContent = line.text ?? '';
    if (nextEl) {
      nextEl.textContent =
        currentDialogue.index >= currentDialogue.lines.length - 1 ? '轻点收束此段' : '轻点继续';
    }
    box.hidden = false;
  }

  function finishTaskDialogue() {
    if (!currentDialogue) return;
    const taskId = currentDialogue.taskId;
    currentDialogue = null;
    if (taskId && activeMemory) memoryTasks.add(taskId);
    busy = false;
    renderDialogue();
    refreshMemoryTaskUI();
    audio?.select();
  }

  function openTaskDialogue(task, { auto = false } = {}) {
    if (mode !== 'memory' || !activeMemory || currentDialogue) return false;
    const lines = task.lines ?? [];
    if (!lines.length) {
      memoryTasks.add(task.id);
      refreshMemoryTaskUI();
      return true;
    }
    currentDialogue = {
      taskId: task.id,
      lines,
      index: 0,
      auto,
    };
    busy = true;
    audio?.click();
    renderDialogue();
    return true;
  }

  function advanceDialogue() {
    if (!currentDialogue || autoSkipping) return;
    if (currentDialogue.index < currentDialogue.lines.length - 1) {
      currentDialogue.index += 1;
      audio?.click();
      renderDialogue();
      return;
    }
    finishTaskDialogue();
  }

  function showMemoryScene(identity, { auto = false } = {}) {
    if (!identity) return;
    state.markSeen(identity.id);
    activeMemory = identity;
    memoryTasks = new Set();
    currentDialogue = null;
    mode = 'memory';
    busy = false;
    drag = null;
    root.classList.add('is-scene');
    root.classList.remove('is-tied', 'is-table');
    setImmersive(true);

    const sprites = (identity.sprites ?? [])
      .map(
        (sprite) => `
          <img
            class="fox-memory__sprite"
            src="${escapeHtml(assetUrl(sprite.src))}"
            alt=""
            aria-hidden="true"
            draggable="false"
            style="left:${sprite.left}%;bottom:${sprite.bottom}%;height:${sprite.height}%"
          />`,
      )
      .join('');

    const story = (identity.story ?? [])
      .map((line) => `<p>${escapeHtml(line)}</p>`)
      .join('');

    const tasks = identity.tasks ?? [];
    const hotspots = tasks
      .map((task) => {
        const rect = task.rect ?? { x: 40, y: 40, w: 20, h: 20 };
        const item = task.image
          ? `<img class="fox-memory__item" src="${escapeHtml(assetUrl(task.image))}" alt="" aria-hidden="true" draggable="false" style="--item-scale:${Number(
              task.imageScale ?? 1,
            )};--item-brightness:${Number(task.imageBrightness ?? 0.96)}" />`
          : '';
        return `
          <button
            class="fox-memory__hotspot${item ? ' has-item' : ''}"
            type="button"
            data-fox-task="${escapeHtml(task.id)}"
            aria-label="查看${escapeHtml(task.label)}"
            style="left:${rect.x}%;top:${rect.y}%;width:${rect.w}%;height:${rect.h}%"
          >
            ${item}
            <span class="fox-memory__hotspot-mark" aria-hidden="true"></span>
            <span class="fox-memory__hotspot-label">${escapeHtml(task.label)}</span>
          </button>`;
      })
      .join('');

    memoryEl.innerHTML = `
      <img
        class="fox-memory__bg"
        src="${escapeHtml(assetUrl(identity.background))}"
        alt=""
        aria-hidden="true"
        draggable="false"
      />
      <div class="fox-memory__shade" aria-hidden="true"></div>
      <div class="fox-memory__sprites">${sprites}</div>
      <div class="fox-memory__hotspots">${hotspots}</div>
      <div class="fox-memory__caption">
        <p class="fox-memory__eyebrow">旧梦 ${NUMERALS[identities.indexOf(identity)] ?? ''} / ${total} · ${escapeHtml(
          identity.label,
        )}</p>
        <h3>${escapeHtml(identity.title)}</h3>
        <p class="fox-memory__sub">${escapeHtml(identity.subtitle ?? '')}</p>
        <div class="fox-memory__story">${story}</div>
        <p class="fox-memory__task-progress">旧梦三处 · <span data-fox-task-count>0 / ${tasks.length}</span></p>
      </div>
      <button
        class="fox-memory__exit is-locked"
        type="button"
        data-fox-exit
        disabled
        aria-disabled="true"
        aria-label="${escapeHtml(identity.exit?.label ?? '收束旧梦')}"
      >
        <span class="fox-memory__exit-icon" aria-hidden="true">${
          EXIT_ICONS[identity.exit?.icon] ?? EXIT_ICONS.branch
        }</span>
        <span class="fox-memory__exit-label">
          <small>看过三处旧梦</small>
          <strong>${escapeHtml(identity.exit?.label ?? '离开旧梦')}</strong>
        </span>
      </button>
      <button class="fox-memory__dialogue" type="button" data-fox-dialogue hidden>
        <span class="fox-memory__dialogue-speaker" data-fox-speaker></span>
        <span class="fox-memory__dialogue-text" data-fox-line></span>
        <span class="fox-memory__dialogue-next" data-fox-dialogue-next>轻点继续</span>
      </button>
    `;

    tiedEl.hidden = true;
    tangleEl.hidden = true;
    finalEl.hidden = true;
    memoryEl.hidden = false;
    renderDialogue();
    refreshMemoryTaskUI();
    setProgressSafe(`旧梦 ${state.seen.size} / ${total}`);
    setFeedbackSafe(
      tasks.length
        ? '轻点旧梦里的三处旧人旧物，看过之后再收束它。'
        : '看过这段旧梦，轻点旧物收束它。',
      'neutral',
    );
    audio?.select();
    refreshRail();
  }

  function showFinal({ skipped = false } = {}) {
    mode = 'final';
    busy = true;
    activeMemory = null;
    memoryTasks = new Set();
    currentDialogue = null;
    drag = null;
    tiedEl.hidden = true;
    tangleEl.hidden = true;
    memoryEl.hidden = true;
    finalEl.hidden = false;
    root.classList.add('is-scene');
    root.classList.add('is-autoskip');
    root.classList.remove('is-tied', 'is-table');
    setImmersive(false);
    finalEl.classList.remove('is-running');
    void finalEl.offsetWidth;
    finalEl.classList.add('is-running');
    setProgressSafe('五线尽解');
    setFeedbackSafe(definition.finalCaption ?? '五线尽解，她终于以人形散去。', 'success');
    audio?.select();
    window.clearTimeout(finalTimer);
    finalTimer = window.setTimeout(() => {
      if (destroyed) return;
      if (skipped) finishSkipped?.();
      else onSolved?.();
    }, 2500);
  }

  function finishFoxGame({ skipped = false } = {}) {
    if (destroyed) return;
    setProgressSafe('五线尽解');
    setFeedbackSafe(definition.finalCaption ?? '五线尽解，她终于以人形散去。', 'success');
    if (skipped) finishSkipped?.();
    else onSolved?.();
  }

  function resetHandleForDrag(activeDrag) {
    if (!activeDrag) return;
    const { ropeId, handleId } = activeDrag;
    if (ropeId === 'chai' && handleId === 'loop') {
      runtime.chai.loopRadius = initialRuntime.chai.loopRadius;
      runtime.chai.loopAngle = initialRuntime.chai.loopAngle;
      return;
    }
    if (ropeId === 'yingwu') {
      if (handleId === 'left') runtime.yingwu.left = clonePoint(initialRuntime.yingwu.left);
      if (handleId === 'right') runtime.yingwu.right = clonePoint(initialRuntime.yingwu.right);
      if (handleId === 'knot') runtime.yingwu.knot = clonePoint(initialRuntime.yingwu.knot);
      return;
    }
    runtime[ropeId].free = clonePoint(initialRuntime[ropeId].free);
  }

  function completeRope(identity) {
    const completed = state.completeActive();
    if (!completed) return;
    busy = true;
    drag = null;
    root.classList.remove('is-scene');
    refreshRail();
    refreshTangle();
    setProgressSafe(`红线 ${doneCount()} / ${total}`);
    setFeedbackSafe(`第${identityNumber(identity)}根红线已解，进入旧梦。`, 'success');
    audio?.select();
    window.clearTimeout(manualOpenTimer);
    manualOpenTimer = window.setTimeout(() => {
      manualOpenTimer = 0;
      if (destroyed || autoSkipping) return;
      showMemoryScene(identity);
    }, 520);
  }

  function beginManualMemoryExit(button) {
    if (mode !== 'memory' || busy || autoSkipping || !activeMemory) return;
    const tasks = currentMemoryTasks();
    if (memoryTasks.size < tasks.length) return;
    busy = true;
    button?.classList.add('is-used');
    audio?.click();
    window.clearTimeout(manualExitTimer);
    manualExitTimer = window.setTimeout(() => {
      manualExitTimer = 0;
      if (destroyed || autoSkipping) return;
      if (state.allDone) {
        hideMemoryScene();
        finishFoxGame({ skipped: false });
        return;
      }
      hideMemoryScene();
      busy = false;
      showTangleMode();
    }, 440);
  }

  function startDrag(handleId, pointAtDown) {
    const active = state.activeRope;
    if (!active || mode !== 'tangle' || busy || autoSkipping) return null;
    const allowed = getActiveHandles(active.id, active.phase ?? 0, runtime).some(
      (handle) => handle.id === handleId,
    );
    if (!allowed) return null;

    const newDrag = {
      ropeId: active.id,
      handleId,
      startFree: runtime[active.id]?.free ? clonePoint(runtime[active.id].free) : null,
      startLeft: runtime.yingwu?.left ? clonePoint(runtime.yingwu.left) : null,
      startRight: runtime.yingwu?.right ? clonePoint(runtime.yingwu.right) : null,
      startKnot: runtime.yingwu?.knot ? clonePoint(runtime.yingwu.knot) : null,
      startLoopRadius: runtime.chai?.loopRadius,
      startLoopAngle: runtime.chai?.loopAngle,
      progress: 0,
      ringPassed: false,
      warned: false,
    };
    drag = newDrag;
    audio?.click();
    updateDrag(clampToView(pointAtDown));
    return true;
  }

  function updateDrag(point) {
    if (!drag) return;
    const safePoint = clampToView(point);
    const { ropeId, handleId } = drag;

    if (ropeId === 'huashan' || ropeId === 'chen' || ropeId === 'li') {
      runtime[ropeId].free = clonePoint(safePoint);
      if (ropeId === 'chen' || ropeId === 'li') {
        const info = getRopePhaseInfo(ropeId, 0);
        const nearest = nearestPointOnSamples(info.guide.samples, safePoint);
        if (nearest.distance <= info.tolerance) {
          drag.progress = Math.max(drag.progress, nearest.ratio);
          drag.warned = false;
        } else if (!drag.warned) {
          drag.warned = true;
          setFeedbackSafe('线头离虚线太远，顺着虚线走。', 'error');
        }
        if (ropeId === 'chen') {
          const ring = GUIDES.chen.ring;
          if (Math.hypot(safePoint.x - ring.x, safePoint.y - ring.y) <= ring.radius + 16) {
            drag.ringPassed = true;
          }
        }
      }
    } else if (ropeId === 'chai' && handleId === 'loop') {
      const center = GUIDES.chai.loopCenter;
      const dx = safePoint.x - center.x;
      const dy = safePoint.y - center.y;
      const radius = Math.hypot(dx, dy);
      runtime.chai.loopRadius = Math.max(
        GUIDES.chai.baseRadius,
        Math.min(GUIDES.chai.maxRadius, radius),
      );
      if (radius > 2) runtime.chai.loopAngle = Math.atan2(dy, dx);
    } else if (ropeId === 'chai' && handleId === 'free') {
      runtime.chai.free = clonePoint(safePoint);
    } else if (ropeId === 'yingwu') {
      if (handleId === 'left') runtime.yingwu.left = clonePoint(safePoint);
      if (handleId === 'right') runtime.yingwu.right = clonePoint(safePoint);
      if (handleId === 'knot') runtime.yingwu.knot = clonePoint(safePoint);
    }

    if (!destroyed) refreshTangle();
  }

  function finishDrag(point) {
    if (!drag) return;
    const currentDrag = drag;
    updateDrag(point);
    const safePoint = clampToView(point);
    const { ropeId, handleId } = currentDrag;
    let succeeded = false;

    if (ropeId === 'huashan') {
      const target = GUIDES.huashan.target;
      succeeded = distance(safePoint, target) <= target.radius;
    } else if (ropeId === 'chen') {
      succeeded = currentDrag.progress >= 0.96 && currentDrag.ringPassed;
    } else if (ropeId === 'li') {
      succeeded = currentDrag.progress >= 0.96;
    } else if (ropeId === 'chai' && handleId === 'loop') {
      if (runtime.chai.loopRadius >= GUIDES.chai.expandRadius * 0.96) {
        runtime.chai.loopRadius = GUIDES.chai.expandRadius;
        state.setPhase('chai', 1);
        drag = null;
        refreshRail();
        refreshActiveInstruction();
        refreshTangle();
        setFeedbackSafe('绳环已开，再把线头拖到右下方。', 'neutral');
        audio?.select();
        return;
      }
      drag = null;
      resetHandleForDrag(currentDrag);
      refreshTangle();
      setFeedbackSafe('绳环还没拉开，再往外拖一点。', 'error');
      audio?.deny();
      return;
    } else if (ropeId === 'chai' && handleId === 'free') {
      const target = GUIDES.chai.target;
      succeeded = distance(safePoint, target) <= target.radius;
    } else if (ropeId === 'yingwu') {
      if (handleId === 'left') {
        if (distance(safePoint, GUIDES.yingwu.pin) <= GUIDES.yingwu.pin.radius) {
          runtime.yingwu.left = clonePoint(GUIDES.yingwu.pin);
          state.setPhase('yingwu', 1);
          drag = null;
          refreshRail();
          refreshActiveInstruction();
          refreshTangle();
          setFeedbackSafe('这一端已固定在钉上，再拖另一端。', 'neutral');
          audio?.select();
          return;
        }
        drag = null;
        resetHandleForDrag(currentDrag);
        refreshTangle();
        setFeedbackSafe('还没固定到钉上，再靠近一点。', 'error');
        audio?.deny();
        return;
      }
      if (handleId === 'right') {
        if (distance(safePoint, GUIDES.yingwu.rightTarget) <= GUIDES.yingwu.rightTarget.radius) {
          runtime.yingwu.right = clonePoint(GUIDES.yingwu.rightTarget);
          state.setPhase('yingwu', 2);
          drag = null;
          refreshRail();
          refreshActiveInstruction();
          refreshTangle();
          setFeedbackSafe('两端都稳住了，最后把中心结向上拉开。', 'neutral');
          audio?.select();
          return;
        }
        drag = null;
        resetHandleForDrag(currentDrag);
        refreshTangle();
        setFeedbackSafe('另一端还没拉到光处。', 'error');
        audio?.deny();
        return;
      }
      if (handleId === 'knot') {
        succeeded = distance(safePoint, GUIDES.yingwu.knotTarget) <= GUIDES.yingwu.knotTarget.radius;
      }
    }

    if (succeeded) {
      const identity = state.activeIdentity;
      drag = null;
      completeRope(identity);
      return;
    }

    drag = null;
    resetHandleForDrag(currentDrag);
    refreshTangle();
    audio?.deny();
    if (ropeId === 'chen' || ropeId === 'li') {
      setFeedbackSafe('线头没有走完虚线，再试一次。', 'error');
    } else {
      setFeedbackSafe('线头还没到光亮处，再拖一次。', 'error');
    }
  }

  function cancelDrag() {
    if (!drag) return;
    const currentDrag = drag;
    drag = null;
    resetHandleForDrag(currentDrag);
    if (mode === 'tangle' && !destroyed) {
      refreshTangle();
      setFeedbackSafe('拖拽中断，线头已回到原处。', 'error');
    }
  }

  const pointerDownHandler = (point, event) => {
    if (destroyed || mode !== 'tangle' || busy || autoSkipping) return false;
    if (event.target instanceof Element) {
      const handle = event.target.closest('[data-fox-handle]');
      if (handle) {
        return Boolean(startDrag(handle.dataset.foxHandle, point));
      }
    }
    return false;
  };

  pointerController = new FoxThreadPointer({
    element: ropeSvg,
    onDown: pointerDownHandler,
    onMove: (point) => updateDrag(point),
    onUp: (point) => finishDrag(point),
    onCancel: () => cancelDrag(),
  });

  tiedButton?.addEventListener('click', () => {
    if (mode === 'tied') enterTableMode();
  });

  memoryEl.addEventListener('click', (event) => {
    if (autoSkipping) return;
    if (currentDialogue) {
      advanceDialogue();
      return;
    }
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    const taskButton = target.closest('[data-fox-task]');
    if (taskButton) {
      const task = currentMemoryTasks().find((item) => item.id === taskButton.dataset.foxTask);
      if (task) openTaskDialogue(task);
      return;
    }

    const exitButton = target.closest('[data-fox-exit]');
    if (exitButton) beginManualMemoryExit(exitButton);
  });

  async function autoPlayTask(task) {
    if (destroyed) return;
    openTaskDialogue(task, { auto: true });
    const lines = task.lines ?? [];
    if (!lines.length) return;
    for (let index = 0; index < lines.length; index += 1) {
      if (destroyed) return;
      if (currentDialogue) currentDialogue.index = index;
      renderDialogue();
      await wait(dialoguePauseMs(lines[index]?.text));
    }
    if (destroyed) return;
    finishTaskDialogue();
    await wait(180);
  }

  async function autoPlayMemory(identity) {
    if (destroyed) return;
    // 若正停在旧梦里，重新铺开这一场，确保三处对白都能完整自动播放。
    showMemoryScene(identity, { auto: true });
    await wait(520);
    if (destroyed) return;

    for (const task of identity.tasks ?? []) {
      if (destroyed) return;
      await autoPlayTask(task);
    }
    if (destroyed) return;
    await wait(320);
    if (destroyed) return;

    const exitButton = memoryEl.querySelector('[data-fox-exit]');
    exitButton?.classList.add('is-auto-press');
    audio?.click();
    await wait(460);
    if (destroyed) return;
    hideMemoryScene();
  }

  function requestSkip() {
    if (destroyed || autoSkipping) return false;
    autoSkipping = true;
    busy = true;
    drag = null;
    currentDialogue = null;
    pointerController?.cancel();
    clearManualTimers();
    root.classList.add('is-autoskip');
    setFeedbackSafe('跳过解线：旧梦将依次自动播放。', 'neutral');

    void (async () => {
      if (mode === 'final') {
        finishSkipped?.();
        return;
      }

      if (mode === 'memory' && activeMemory) {
        const current = activeMemory;
        await autoPlayMemory(current);
        if (destroyed) return;
      }

      for (const identity of state.identities) {
        if (destroyed) return;
        if (state.isSeen(identity.id)) continue;
        await autoPlayMemory(identity);
        if (destroyed) return;
      }

      if (destroyed) return;
      finishFoxGame({ skipped: true });
    })();

    return true;
  }

  showTiedMode();
  refreshRail();

  return {
    requestSkip,
    isAutoSkipping() {
      return autoSkipping;
    },
    canPause() {
      return (
        !destroyed &&
        !autoSkipping &&
        mode !== 'final' &&
        !manualOpenTimer &&
        !manualExitTimer &&
        !drag
      );
    },
    resume() {
      if (destroyed) return;
      setImmersive(mode === 'memory');
    },
    destroy() {
      destroyed = true;
      autoSkipping = true;
      clearManualTimers();
      currentDialogue = null;
      drag = null;
      setImmersive(false);
      pointerController?.destroy();
      pointerController = null;
    },
  };
}

export default mountFoxThreadGame;
