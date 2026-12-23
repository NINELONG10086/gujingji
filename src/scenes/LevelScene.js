import { ClueSystem } from '../systems/ClueSystem.js';
import { DialogueSystem } from '../systems/DialogueSystem.js';
import { MirrorSystem } from '../systems/MirrorSystem.js';
import { CaptureOverlay } from '../ui/CaptureOverlay.js';
import { ClueBook } from '../ui/ClueBook.js';
import { DeductionPanel } from '../ui/DeductionPanel.js';
import { EndingOverlay } from '../ui/EndingOverlay.js';
import { LeaveDialog } from '../ui/LeaveDialog.js';
import { VolumeDialog } from '../ui/VolumeDialog.js';
import { assetUrl } from '../utils/assets.js';
import { escapeHtml } from '../utils/html.js';

/**
 * LevelScene
 * ------------------------------------------------------------------
 * 场景编排者：
 * - 承载背景与调查点（环境 5 处 + 事件后出现的来客 2 处）；
 * - 协调 MirrorSystem / ClueSystem / DialogueSystem 及三块界面：
 *   ClueBook（线索册）、DeductionPanel（推镜定论）、EndingOverlay（卷末）；
 * - 管理关卡流程：入堂 → 调查 → 二更来客 → 镜中照见 → 定论 → 结局。
 */
export class LevelScene {
  constructor({
    container,
    level,
    audio = null,
    onExit = null,
    onRestart = null,
    onComplete = null,
    onNext = null,
    nextLevel = null,
  }) {
    this.container = container;
    this.level = level;
    this.audio = audio;
    this.onExit = onExit;
    this.onRestart = onRestart;
    this.onComplete = onComplete;
    this.onNext = onNext;
    this.nextLevel = nextLevel;

    this.clues = new ClueSystem(level.clues);
    this.scenes = this.buildScenes();
    this.initialSceneId = 'main';
    this.activeSceneId = this.initialSceneId;
    this.activeSceneDef = this.scenes[this.initialSceneId];
    this.hotspotEls = new Map();
    this.activateSceneDefinitions(this.activeSceneDef);

    this.busy = false;
    this.introDone = false;
    this.encounterStarted = false;
    this.encounterVisible = false;
    this.puzzleAnnounced = false;
    this.solved = false;
    this.traceMode = false;
    this.returning = false;
    this.farewellOrderDone = false;
    this.destroyed = false;

    this.toastTimers = new Set();
    this.introHideTimer = 0;
    this.mirrorNudgeTimer = 0;

    this.root = document.createElement('main');
    this.root.className = 'level-frame game-frame is-intro';
    this.root.dataset.level = level.id;
    this.root.dataset.scene = this.activeSceneId;
    this.root.setAttribute('aria-label', `${level.chapter} · ${level.title}`);
    this.root.innerHTML = this.template();
    this.container.replaceChildren(this.root);

    this.sceneEl = this.root.querySelector('.scene');
    this.sceneBgEl = this.root.querySelector('.scene__bg');
    this.spotsEl = this.root.querySelector('.spots');
    this.hudEl = this.root.querySelector('.scene-hud');
    this.hudSubtitleEl = this.root.querySelector('[data-hud-subtitle]');
    this.hudPlaceEl = this.root.querySelector('[data-hud-place]');
    this.dialogueEl = this.root.querySelector('.dialogue');
    this.lensEl = this.root.querySelector('.mirror-lens');
    this.flashEl = this.root.querySelector('[data-mirror-flash]');
    this.objectiveEl = this.root.querySelector('[data-objective]');
    this.objectiveMarkEl = this.root.querySelector('[data-objective-mark]');
    this.clueCountEl = this.root.querySelector('[data-clue-count]');
    this.clueTotalEl = this.root.querySelector('[data-clue-total]');
    this.clueBadgeEl = this.root.querySelector('[data-clue-badge]');
    this.traceBtn = this.root.querySelector('[data-action="trace"]');
    this.traceMarkEl = this.traceBtn.querySelector('[data-trace-mark]');
    this.traceLabelEl = this.traceBtn.querySelector('[data-trace-label]');
    this.soundBtn = this.root.querySelector('[data-action="sound"]');
    this.leaveBtn = this.root.querySelector('[data-action="leave"]');
    this.mirrorButton = this.root.querySelector('[data-action="mirror"]');
    this.bookBtn = this.root.querySelector('[data-action="book"]');
    this.hintEl = this.root.querySelector('.scene-hint');
    this.toastStack = this.root.querySelector('.toast-stack');
    this.introEl = this.root.querySelector('[data-intro]');
    this.introBtn = this.root.querySelector('[data-action="enter"]');

    // 暗场期间，HUD 与调查点不可被键盘 / 指针触发
    this.hudEl.inert = true;
    this.spotsEl.inert = true;

    this.dialogue = new DialogueSystem({
      element: this.dialogueEl,
      audio: this.audio,
      onVisibilityChange: (open) => {
        this.root.classList.toggle('has-dialogue', open);
        if (open) this.dismissHint();
      },
    });

    this.mirror = new MirrorSystem({
      frame: this.root,
      button: this.mirrorButton,
      lens: this.lensEl,
      flash: this.flashEl,
      audio: this.audio,
      onChange: (active) => this.handleMirrorChange(active),
    });

    this.clueBook = new ClueBook({
      frame: this.root,
      level: this.level,
      clueSystem: this.clues,
      onDeduce: () => this.openDeduction(),
      onVisibilityChange: () => this.updateBackgroundInert(),
    });

    this.deduction = new DeductionPanel({
      frame: this.root,
      level: this.level,
      clueSystem: this.clues,
      audio: this.audio,
      onSolved: (result) => this.handleSolved(result),
      onVisibilityChange: () => this.updateBackgroundInert(),
    });

    this.capture = new CaptureOverlay({
      frame: this.root,
      audio: this.audio,
      onVisibilityChange: () => this.updateBackgroundInert(),
    });

    this.ending = new EndingOverlay({
      frame: this.root,
      level: this.level,
      nextLevel: this.nextLevel,
      audio: this.audio,
      onNext: () => this.onNext?.(this.nextLevel),
      onRestart: () => this.onRestart?.(),
      onExit: () => this.onExit?.(),
      onVisibilityChange: () => this.updateBackgroundInert(),
    });

    this.leaveDialog = new LeaveDialog({
      frame: this.root,
      level: this.level,
      audio: this.audio,
      onExit: () => this.onExit?.(),
      onVisibilityChange: () => this.updateBackgroundInert(),
    });

    this.volumeDialog = new VolumeDialog({
      frame: this.root,
      audio: this.audio,
      onChange: () => this.syncSoundButton(),
      onVisibilityChange: () => this.updateBackgroundInert(),
    });

    this.handleKeydownBound = (event) => this.handleKeydown(event);
    this.bind();
    this.bindSpotButtons();
    this.syncSoundButton();
    this.syncControlStates();
    this.updateBackgroundInert();
    this.refreshSpotStates();
    this.refreshUI();
  }

  /* ------------------------------ 场景定义 ------------------------------ */

  /**
   * 普通关卡只有一个主场景；终章可额外声明 scenes.dream 等旧梦场景。
   * 主场景沿用顶层的 hotspots / residents / spirits / encounter.visitors。
   */
  buildScenes() {
    const { level } = this;
    const scenes = {
      main: {
        id: 'main',
        background: level.images.background,
        hotspots: level.hotspots ?? [],
        residents: level.residents ?? [],
        spirits: level.spirits ?? [],
        visitors: level.encounter?.visitors ?? [],
        subtitle: level.subtitle,
        place: level.place,
        objectives: level.objectives,
      },
    };

    for (const [id, scene] of Object.entries(level.scenes ?? {})) {
      scenes[id] = {
        ...scene,
        id,
        background: scene.background ?? level.images.background,
        hotspots: scene.hotspots ?? [],
        residents: scene.residents ?? [],
        spirits: scene.spirits ?? [],
        visitors: scene.visitors ?? [],
        subtitle: scene.subtitle ?? level.subtitle,
        place: scene.place ?? level.place,
        objectives: scene.objectives ?? level.objectives,
      };
    }
    return scenes;
  }

  /** 只切换调查点数据；DOM 重建由 bindSpotButtons / enterScene 负责。 */
  activateSceneDefinitions(scene) {
    this.envDefs = (scene.hotspots ?? []).map((def) => ({ ...def, kind: 'environment' }));
    this.residentDefs = (scene.residents ?? []).map((def) => ({ ...def, kind: 'resident' }));
    this.visitorDefs = (scene.visitors ?? []).map((def) => ({ ...def, kind: 'visitor' }));
    this.spiritDefs = (scene.spirits ?? []).map((def) => ({ ...def, kind: 'spirit' }));
    this.hotspotDefs = new Map(
      [...this.envDefs, ...this.residentDefs, ...this.visitorDefs, ...this.spiritDefs].map((def) => [
        def.id,
        def,
      ]),
    );
    this.allSpotDefs = [
      ...this.envDefs,
      ...this.spiritDefs,
      ...this.visitorDefs,
      ...this.residentDefs,
    ];
  }

  bindSpotButtons() {
    this.hotspotEls.clear();
    this.spotsEl.querySelectorAll('[data-spot-id]').forEach((button) => {
      this.hotspotEls.set(button.dataset.spotId, button);
      button.addEventListener('click', () => this.handleSpotClick(button.dataset.spotId));
    });
  }

  /* ------------------------------- 模板 ------------------------------- */

  template() {
    const { level } = this;
    const background = assetUrl(this.activeSceneDef.background);
    const mirror = assetUrl(level.images.mirror);
    const mirrorAwake = assetUrl(level.images.mirrorAwake);
    const introLines = level.intro.lines
      .map((line) => `<p class="intro__text">${escapeHtml(line)}</p>`)
      .join('');

    return `
      <div class="scene">
        <img class="scene__bg" src="${background}" alt="" aria-hidden="true" draggable="false" />
        <div class="scene__tone" aria-hidden="true"></div>
        <div class="scene__grain" aria-hidden="true"></div>
        <div class="motes" aria-hidden="true">${this.renderMotes()}</div>

        <div class="mirror-layer" aria-hidden="true">
          <div class="mirror-layer__mist"></div>
          <div class="mirror-layer__veins"></div>
          <div class="mirror-lens"></div>
        </div>

        <div class="spots" aria-label="${escapeHtml(level.spotsLabel ?? '场景中的调查点')}">
          ${this.renderSpots()}
        </div>

        <div class="mirror-flash" data-mirror-flash aria-hidden="true"></div>
      </div>

      <header class="scene-hud">
        <div class="hud-location">
          <p class="chapter-tag"><span>${escapeHtml(level.chapter)}</span><i></i><span>${escapeHtml(level.chapterLatin)}</span></p>
          <div class="hud-location__row">
            <h1>${escapeHtml(level.title)}</h1>
            <span class="hud-location__seal" aria-hidden="true">${escapeHtml(level.sealChar)}</span>
          </div>
          <p class="hud-location__meta">
            <span data-hud-subtitle>${escapeHtml(this.activeSceneDef.subtitle)}</span>
            <i></i>
            <span data-hud-place>${escapeHtml(this.activeSceneDef.place)}</span>
          </p>
          <div class="objective" role="status" aria-live="polite">
            <span class="objective__mark" data-objective-mark aria-hidden="true">寻</span>
            <div class="objective__body">
              <small>现下所求</small>
              <p data-objective>${escapeHtml(this.activeSceneDef.objectives.explore)}</p>
            </div>
          </div>
        </div>

        <div class="hud-actions">
          <div class="hud-chips">
            <button class="chip-btn" type="button" data-action="trace" aria-pressed="false" aria-label="标出所有调查点">
              <span class="chip-btn__mark" data-trace-mark aria-hidden="true">寻</span>
              <span class="chip-btn__label" data-trace-label>寻迹</span>
            </button>
            <button class="chip-btn chip-btn--sound" type="button" data-action="sound" aria-haspopup="dialog" aria-label="调节背景音乐与音效音量">
              <span class="chip-btn__mark" data-sound-mark aria-hidden="true">音</span>
              <span class="chip-btn__label" data-sound-label>音量</span>
            </button>
            <button class="chip-btn" type="button" data-action="leave" aria-label="暂别${escapeHtml(level.title)}，返回卷首">
              <span class="chip-btn__mark" aria-hidden="true">归</span>
              <span class="chip-btn__label">归卷</span>
            </button>
          </div>

          <div class="hud-cards">
            <button
              class="tool-card tool-card--mirror"
              type="button"
              data-action="mirror"
              aria-pressed="false"
              aria-label="拨动古镜，照见肉眼难辨之物"
            >
              <span class="tool-card__art" aria-hidden="true">
                <img data-mirror-art="normal" src="${mirror}" alt="" draggable="false" />
                <img data-mirror-art="awake" src="${mirrorAwake}" alt="" draggable="false" aria-hidden="true" />
              </span>
              <span class="tool-card__caption">
                <strong>古镜</strong>
                <small data-mirror-label>拨镜照见</small>
              </span>
            </button>

            <button class="tool-card tool-card--book" type="button" data-action="book" aria-label="打开线索册">
              <span class="tool-card__book" aria-hidden="true">
                <i class="tool-card__binding"></i>
                <span class="tool-card__book-seal">卷</span>
                <i class="tool-card__book-line"></i>
                <i class="tool-card__book-line tool-card__book-line--short"></i>
              </span>
              <span class="tool-card__caption">
                <strong>线索册</strong>
                <small><span data-clue-count>0</span>/<span data-clue-total>${level.clues.length}</span> 已得</small>
              </span>
              <span class="tool-card__badge" data-clue-badge aria-hidden="true">0</span>
            </button>
          </div>
        </div>
      </header>

      <div class="vision-banner" aria-hidden="true">
        <span>镜中观照</span><i></i><span>轻点古镜收镜</span>
      </div>

      <div class="scene-hint">
        <span class="scene-hint__pulse" aria-hidden="true"></span>
        <span>${escapeHtml(level.hint.start)}</span>
        <i></i>
        <span>${escapeHtml(level.hint.trace)}</span>
      </div>

      <div class="toast-stack" aria-live="polite" aria-atomic="false"></div>

      <div class="dialogue" hidden></div>

      <div class="intro" data-intro>
        <div class="intro__veil" aria-hidden="true"></div>
        <div class="intro__content">
          <p class="intro__chapter"><span></span>${escapeHtml(level.intro.chapter)}<span></span></p>
          <h2 class="intro__title">${escapeHtml(level.intro.title)}</h2>
          <p class="intro__date">${escapeHtml(level.intro.date)}</p>
          <div class="intro__rule" aria-hidden="true"></div>
          <div class="intro__lines">${introLines}</div>
          <button class="intro__enter" type="button" data-action="enter">
            <span>${escapeHtml(level.intro.action)}</span><i aria-hidden="true">→</i>
          </button>
          <p class="intro__foot">${escapeHtml(level.intro.footnote)}</p>
        </div>
      </div>
    `;
  }

  renderSpots() {
    return this.allSpotDefs
      .map((def) => {
        const isVisitor = def.kind === 'visitor';
        const isResident = def.kind === 'resident';
        const isSpirit = def.kind === 'spirit';
        const isFigure = isVisitor || isResident || isSpirit;
        const hasMirrorClue = Boolean(def.mirror?.clueId);
        const classes = [
          'spot',
          isFigure ? 'spot--visitor' : 'spot--environment',
          isResident ? 'spot--resident' : '',
          isSpirit ? 'spot--spirit' : '',
          def.flipX ? 'spot--mirrored' : '',
          isResident ? 'is-visible' : '',
          hasMirrorClue ? 'has-mirror-clue' : '',
          def.capture ? 'has-capture' : '',
        ]
          .filter(Boolean)
          .join(' ');
        const visitorIndex = isVisitor ? this.visitorDefs.indexOf(def) : -1;
        const delay = isVisitor ? `;--delay:${visitorIndex * 0.2}s` : '';
        const style = `left:${def.rect.x}%;top:${def.rect.y}%;width:${def.rect.w}%;height:${def.rect.h}%${delay}`;
        const resolveMarkup = def.resolve
          ? `<span class="spot__resolve" aria-hidden="true">
              <img class="resolve-img resolve-img--tied" src="${escapeHtml(
                assetUrl(def.resolve.tied ?? def.sprite),
              )}" alt="" draggable="false" />
              <img class="resolve-img resolve-img--untied" src="${escapeHtml(
                assetUrl(def.resolve.untied),
              )}" alt="" draggable="false" />
              ${def.resolve.human
                ? `<img class="resolve-img resolve-img--human" src="${escapeHtml(
                    assetUrl(def.resolve.human),
                  )}" alt="" draggable="false" />`
                : ''}
            </span>`
          : '';

        let figure = '';
        if (isVisitor) {
          figure = `<span class="spot__figure" aria-hidden="true">
              <img class="visitor-img visitor-img--normal" src="${escapeHtml(assetUrl(def.sprite.normal))}" alt="" draggable="false" />
              <img class="visitor-img visitor-img--awake" src="${escapeHtml(assetUrl(def.sprite.awake))}" alt="" draggable="false" style="--awake-shift:${escapeHtml(def.sprite.awakeShiftY ?? '0%')}" />
            </span>`;
        } else if (isResident || isSpirit) {
          figure = `<span class="spot__figure" aria-hidden="true">
              <img class="visitor-img visitor-img--normal visitor-img--single" src="${escapeHtml(assetUrl(def.sprite))}" alt="" draggable="false" />
              ${resolveMarkup}
            </span>`;
        }

        return `
          <button
            class="${classes}"
            type="button"
            data-spot-id="${escapeHtml(def.id)}"
            data-kind="${def.kind}"
            aria-label="调查${escapeHtml(def.name)}"
            style="${style}"
            ${isVisitor || isSpirit ? 'hidden' : ''}
          >
            ${figure}
            <span class="spot__frame" aria-hidden="true"></span>
            <span class="spot__halo" aria-hidden="true"></span>
            <span class="spot__sigil" aria-hidden="true"></span>
            <span class="spot__label">
              <em>${escapeHtml(def.name)}</em>
              <small data-spot-hint>轻点调查</small>
            </span>
          </button>`;
      })
      .join('');
  }

  renderMotes() {
    return Array.from({ length: 18 }, (_, index) => {
      const left = (6 + Math.random() * 88).toFixed(2);
      const top = (22 + Math.random() * 62).toFixed(2);
      const size = (1.5 + Math.random() * 2.6).toFixed(2);
      const duration = (9 + Math.random() * 10).toFixed(2);
      const delay = -(Math.random() * 16).toFixed(2);
      const drift = (Math.random() * 60 - 30).toFixed(0);
      const opacity = (0.25 + Math.random() * 0.45).toFixed(2);
      return `<span class="mote" style="left:${left}%;top:${top}%;--s:${size}px;--d:${duration}s;--delay:${delay}s;--drift:${drift}px;--o:${opacity}"></span>`;
    }).join('');
  }

  /* ------------------------------- 绑定 ------------------------------- */

  bind() {
    this.introBtn.addEventListener('click', () => this.finishIntro());

    this.traceBtn.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.setTraceMode(!this.traceMode);
    });

    this.soundBtn.addEventListener('click', () => this.openVolume());

    this.leaveBtn.addEventListener('click', () => this.openLeaveConfirm());

    this.bookBtn.addEventListener('click', () => this.openClueBook());

    document.addEventListener('keydown', this.handleKeydownBound);
  }

  /* ------------------------------ 基础状态 ------------------------------ */

  canInteract() {
    return (
      this.introDone &&
      !this.busy &&
      !this.ending.isOpen &&
      !this.leaveDialog.isOpen &&
      !this.volumeDialog.isOpen &&
      !this.deduction.isOpen &&
      !this.clueBook.isOpen &&
      !this.capture?.isOpen
    );
  }

  /** 弹层、暗场对白或入堂引子打开时，HUD 与场景热点对键盘和指针同时封闭 */
  updateBackgroundInert() {
    if (!this.hudEl || !this.spotsEl) return;
    const overlayOpen = Boolean(
      this.ending?.isOpen ||
        this.leaveDialog?.isOpen ||
        this.volumeDialog?.isOpen ||
        this.deduction?.isOpen ||
        this.clueBook?.isOpen ||
        this.capture?.isOpen,
    );
    const locked = !this.introDone || this.busy || overlayOpen;
    this.hudEl.inert = locked;
    this.spotsEl.inert = locked;
  }

  isPuzzleReady() {
    // 旧梦取证场景里，即使线索已齐也先走「梦醒」流程，回到现世再开定论。
    if (this.activeSceneDef?.returnScene) return false;
    return this.clues.hasAll(this.level.puzzle.required);
  }

  syncSoundButton() {
    const muted = Boolean(this.audio?.muted);
    const mark = this.soundBtn.querySelector('[data-sound-mark]');
    const label = this.soundBtn.querySelector('[data-sound-label]');
    if (mark) mark.textContent = muted ? '静' : '音';
    if (label) label.textContent = muted ? '静音' : '音量';
    this.soundBtn.classList.toggle('is-off', muted);
    this.soundBtn.setAttribute(
      'aria-label',
      muted ? '调节音量（当前已静音）' : '调节背景音乐与音效音量',
    );
  }

  openVolume() {
    if (!this.canInteract() || this.volumeDialog.isOpen) return;
    if (this.dialogue.isOpen) this.dialogue.cancel();
    this.volumeDialog.open({ fallbackFocus: this.soundBtn });
  }

  setTraceMode(nextValue) {
    if (!this.introDone || this.busy || this.ending.isOpen) return;
    const next = Boolean(nextValue);
    if (next === this.traceMode) return;
    this.traceMode = next;
    this.root.classList.toggle('is-tracing', next);
    this.traceBtn.setAttribute('aria-pressed', String(next));
    this.traceBtn.setAttribute(
      'aria-label',
      next ? '收起调查点标记' : '标出所有调查点',
    );
    if (this.traceMarkEl) this.traceMarkEl.textContent = next ? '收' : '寻';
    if (this.traceLabelEl) this.traceLabelEl.textContent = next ? '收迹' : '寻迹';
    this.audio?.click();
  }

  /** 二更事件对白期间锁定所有调查入口，对白结束后恢复 */
  setBusy(value) {
    this.busy = Boolean(value);
    this.root.classList.toggle('is-busy', this.busy);
    this.syncControlStates();
    this.updateBackgroundInert();
  }

  isSpotModeAllowed(def) {
    const mode = this.mirror.isActive ? 'mirror' : 'normal';
    const modes = def.modes ?? (def.kind === 'spirit' ? ['mirror'] : ['normal', 'mirror']);
    return modes.includes(mode);
  }

  requiresEncounter(def) {
    return def.kind === 'visitor' || def.kind === 'spirit';
  }

  /** 按当前肉眼 / 镜中视角与事件进度，显示或隐藏调查点 */
  refreshSpotAvailability() {
    this.hotspotEls.forEach((button, id) => {
      const def = this.hotspotDefs.get(id);
      if (!def) return;
      const modeAllowed = this.isSpotModeAllowed(def);
      const eventAllowed = !this.requiresEncounter(def) || this.encounterVisible;
      const visible = modeAllowed && eventAllowed;
      button.hidden = !visible;

      if (this.requiresEncounter(def)) {
        if (visible) {
          if (!button.classList.contains('is-visible')) {
            requestAnimationFrame(() => {
              if (!this.destroyed && !button.hidden) button.classList.add('is-visible');
            });
          }
        } else {
          button.classList.remove('is-visible');
        }
      }
    });
  }

  syncControlStates() {
    const locked = this.busy || !this.introDone;
    [this.traceBtn, this.soundBtn, this.leaveBtn, this.mirrorButton, this.bookBtn].forEach((button) => {
      if (button) button.disabled = locked;
    });

    this.refreshSpotAvailability();
    this.hotspotEls.forEach((button) => {
      button.disabled = locked || button.hidden;
    });
  }

  dismissHint() {
    this.hintEl?.classList.add('is-dismissed');
  }

  /* ------------------------------- 流程 ------------------------------- */

  finishIntro() {
    if (this.introDone || this.destroyed) return;
    this.introDone = true;

    if (this.root.classList.contains('is-intro')) {
      this.audio?.ensure();
      this.audio?.startMusic();
      this.audio?.event();
    }

    this.root.classList.remove('is-intro');
    this.root.classList.add('is-entered');
    this.introEl.classList.add('is-leaving');
    this.introBtn.disabled = true;

    window.clearTimeout(this.introHideTimer);
    this.introHideTimer = window.setTimeout(() => {
      this.introEl.hidden = true;
    }, 900);

    this.updateBackgroundInert();
    this.syncControlStates();
    this.refreshSpotStates();
    this.refreshUI();
  }

  handleSpotClick(id) {
    if (!this.canInteract()) return;
    const def = this.hotspotDefs.get(id);
    if (!def) return;

    const mode = this.mirror.isActive ? 'mirror' : 'normal';
    const action = def[mode] ?? def.normal;
    if (!action) return;

    this.audio?.click();
    this.dismissHint();

    // 镜中精怪 / 来客先完成定影小关卡；成功或跳过后才录入原有线索
    if (
      mode === 'mirror' &&
      def.capture &&
      action.clueId &&
      !this.clues.has(action.clueId)
    ) {
      const opened = this.capture.open({
        gameId: def.capture,
        level: this.level,
        subject: def.name,
        kicker: '镜中定影',
        onResolved: ({ skipped }) => this.finishCapture(def, action, skipped),
      });
      if (opened) return;
    }

    if (action.clueId) {
      const { added, clue } = this.clues.collect(action.clueId);
      if (added && clue) {
        this.audio?.clue({ mirror: clue.category === 'mirror' });
        this.showClueToast(clue);
      }
    }

    this.refreshSpotStates();

    const shouldStartEncounter = Boolean(
      this.level.encounter &&
        !this.encounterStarted &&
        !this.encounterVisible &&
        this.clues.hasAll(this.level.encounter.trigger),
    );

    const returnSceneId = this.activeSceneDef?.returnScene;
    const shouldReturnToScene = Boolean(
      returnSceneId &&
        !this.returning &&
        this.clues.hasAll(this.activeSceneDef.returnTrigger ?? []),
    );

    const line = {
      speaker: action.speaker ?? '王勣',
      tone: this.toneForSpeaker(action.speaker),
      text: action.text,
    };

    if (shouldStartEncounter) {
      this.encounterStarted = true;
      if (this.level.encounter.darken) this.root.classList.add('is-dark');
      this.setBusy(true);
      this.refreshUI();
      this.playDialogue([line, ...this.level.encounter.lines], {
        onDone: () => this.finishEncounter(),
      });
      return;
    }

    if (shouldReturnToScene) {
      this.returning = true;
      this.setBusy(true);
      this.refreshUI();
      this.playDialogue([line, ...(this.activeSceneDef.returnLines ?? [])], {
        onDone: () => {
          this.returning = false;
          this.setBusy(false);
          this.enterScene(returnSceneId, { from: 'return' });
        },
      });
      return;
    }

    this.refreshUI();
    this.playDialogue([line], { onDone: () => this.restoreSpotFocus(id) });
  }

  /** 定影小关卡成功或跳过后，录入线索并继续原本的镜中反馈对白。 */
  finishCapture(def, action, skipped = false) {
    if (this.destroyed) return;

    if (action.clueId) {
      const { added, clue } = this.clues.collect(action.clueId);
      if (added && clue) {
        this.audio?.clue({ mirror: clue.category === 'mirror' });
        this.showClueToast(clue);
      }
    }

    this.refreshSpotStates();
    this.refreshUI();

    const line = {
      speaker: action.speaker ?? '王勣',
      tone: this.toneForSpeaker(action.speaker),
      text: action.text,
    };
    this.playDialogue([line], { onDone: () => this.restoreSpotFocus(def.id) });
    this.beginResolveEffect(def);
    void skipped;
  }

  /**
   * 老狸定影结束回到镜中后，依次演出：
   * 被缚狐形 → 解缚狐形 → 鹦鹉人形 → 消散。
   * 四张图都预置在同一个调查点里，只用 opacity 缓慢交叉。
   */
  beginResolveEffect(def) {
    if (!def?.resolve) return;
    const button = this.hotspotEls.get(def.id);
    if (!button || button.classList.contains('is-resolving')) return;

    if (document.activeElement === button) button.blur();
    button.classList.add('is-resolving');
    requestAnimationFrame(() => {
      if (this.destroyed || !button.isConnected) return;
      button.classList.add('is-untied');
    });

    window.setTimeout(() => {
      if (this.destroyed || !button.isConnected) return;
      button.classList.add('is-humanizing');
    }, 2400);

    window.setTimeout(() => {
      if (this.destroyed || !button.isConnected) return;
      button.classList.add('is-vanishing');
    }, 4800);

    window.setTimeout(() => {
      if (this.destroyed || !button.isConnected) return;
      button.classList.add('is-dissolved');
      button.disabled = true;
      button.hidden = true;
      button.setAttribute('aria-hidden', 'true');
    }, 7700);
  }

  toneForSpeaker(speaker) {
    if (speaker === '古镜') return 'mirror';
    if (speaker === '旁白') return 'narrator';
    if (!speaker || speaker === '王勣') return 'wang';
    return 'guest';
  }

  playDialogue(lines, { onDone = null } = {}) {
    this.dialogue.play(lines, { onDone });
    requestAnimationFrame(() => {
      if (!this.destroyed && this.dialogue.isOpen) {
        this.dialogue.box.focus({ preventScroll: true });
      }
    });
  }

  /** 单次调查反馈收起后，把焦点还给触发它的热点，避免键盘焦点落回页面开头 */
  restoreSpotFocus(id) {
    if (
      this.destroyed ||
      !this.introDone ||
      this.busy ||
      this.ending.isOpen ||
      this.leaveDialog.isOpen ||
      this.deduction.isOpen ||
      this.clueBook.isOpen ||
      this.capture?.isOpen
    ) {
      return;
    }
    const button = this.hotspotEls.get(id);
    if (!button || button.disabled || button.hidden) return;
    button.focus({ preventScroll: true });
  }

  finishEncounter() {
    if (this.destroyed || this.encounterVisible) return;
    this.encounterVisible = true;
    if (this.level.encounter.darken) this.root.classList.add('is-dark');

    this.setBusy(false);
    this.audio?.event();
    const encounter = this.level.encounter;

    // 终章：草堂问镜后直接转入独立旧梦场景
    if (encounter.nextScene && this.scenes[encounter.nextScene]) {
      this.enterScene(encounter.nextScene, { from: 'encounter' });
      return;
    }

    this.showToast({
      seal: encounter.toastSeal ?? '客',
      tone: 'event',
      label: encounter.toastLabel,
      title: encounter.toastTitle,
      detail: encounter.toastDetail ?? '来客现身',
    });
    this.refreshSpotStates();
    this.refreshUI();
    this.nudgeMirror();

    if (this.level.encounter.autoMirror && this.mirror && !this.mirror.isActive) {
      // 第四回：旧镜逼问落幕后自动切到镜中，让玩家直接看见被红绳缠住的老狸。
      requestAnimationFrame(() => {
        if (this.destroyed || !this.mirror || this.mirror.isActive || !this.introDone) return;
        this.mirror.setActive(true);
      });
    }

    // 对白落幕后把焦点交给古镜，键盘玩家可以立刻拨镜
    requestAnimationFrame(() => {
      if (!this.destroyed && this.mirrorButton && !this.mirrorButton.disabled) {
        this.mirrorButton.focus({ preventScroll: true });
      }
    });
  }

  /** 关卡内切换场景：换背景、调查点、HUD 地点，但保留线索册与已得线索。 */
  enterScene(sceneId, { from = 'switch' } = {}) {
    const scene = this.scenes[sceneId];
    if (!scene) return false;

    if (this.mirror?.isActive) this.mirror.setActive(false, { silent: true });
    if (this.traceMode) this.setTraceMode(false);

    this.activeSceneId = sceneId;
    this.activeSceneDef = scene;
    this.activateSceneDefinitions(scene);

    if (this.sceneBgEl) this.sceneBgEl.src = assetUrl(scene.background);
    if (this.hudSubtitleEl) this.hudSubtitleEl.textContent = scene.subtitle;
    if (this.hudPlaceEl) this.hudPlaceEl.textContent = scene.place;
    this.root.dataset.scene = sceneId;
    this.root.setAttribute(
      'aria-label',
      `${this.level.chapter} · ${this.level.title} · ${scene.place}`,
    );

    this.spotsEl.innerHTML = this.renderSpots();
    this.bindSpotButtons();
    this.refreshSpotStates();
    this.syncControlStates();
    this.updateBackgroundInert();
    this.refreshUI();

    this.root.classList.remove('is-scene-shift');
    void this.root.offsetWidth;
    this.root.classList.add('is-scene-shift');
    window.setTimeout(() => this.root.classList.remove('is-scene-shift'), 900);

    if (scene.enterToast) {
      this.showToast({ tone: 'event', ...scene.enterToast });
    }

    requestAnimationFrame(() => {
      if (!this.destroyed && this.mirrorButton && !this.mirrorButton.disabled) {
        this.mirrorButton.focus({ preventScroll: true });
      }
    });

    // 终章梦醒回到草堂：先进入「归梦」送别，不打断其它关卡。
    if (
      from === 'return' &&
      this.level.farewell?.returnOrder &&
      !this.farewellOrderDone &&
      !this.solved
    ) {
      this.openFarewellOrder();
    }

    return true;
  }

  handleMirrorChange(active) {
    if (!this.introDone) return;
    if (active) this.clearMirrorNudge({ resetLabel: false });
    // 在普通调查反馈仍展开时拨镜：收起旧反馈，避免文案与视角错位
    if (this.dialogue.isOpen && !this.busy) {
      this.dialogue.cancel();
    }
    this.syncControlStates();
    this.refreshSpotStates();
    this.refreshUI();
  }

  /** 二更来人后，让古镜按钮轻轻发光并把副标题改成「请拨古镜」，直到玩家第一次拨镜 */
  nudgeMirror() {
    if (!this.mirrorButton || this.mirror.isActive) return;
    window.clearTimeout(this.mirrorNudgeTimer);
    this.mirrorButton.classList.add('needs-attention');
    const label = this.mirrorButton.querySelector('[data-mirror-label]');
    if (label) label.textContent = '请拨古镜';
    this.mirrorButton.setAttribute(
      'aria-label',
      this.level.encounter?.nudgeAria ?? '来客已经现身，请拨动古镜照见真形',
    );
    this.mirrorNudgeTimer = window.setTimeout(() => {
      this.clearMirrorNudge();
    }, 9000);
  }

  clearMirrorNudge({ resetLabel = true } = {}) {
    window.clearTimeout(this.mirrorNudgeTimer);
    this.mirrorNudgeTimer = 0;
    if (!this.mirrorButton) return;
    this.mirrorButton.classList.remove('needs-attention');
    if (resetLabel && !this.mirror.isActive) {
      const label = this.mirrorButton.querySelector('[data-mirror-label]');
      if (label) label.textContent = '拨镜照见';
      this.mirrorButton.setAttribute('aria-label', '拨动古镜，照见肉眼难辨之物');
    }
  }

  toggleMirror() {
    if (!this.canInteract()) return;
    if (this.dialogue.isOpen) this.dialogue.cancel();
    this.mirror.toggle();
  }

  openLeaveConfirm() {
    if (!this.canInteract() || this.leaveDialog.isOpen) return;
    if (this.dialogue.isOpen) this.dialogue.cancel();
    this.leaveDialog.open({ fallbackFocus: this.leaveBtn });
  }

  openClueBook() {
    if (!this.canInteract() || this.clueBook.isOpen) return;
    if (this.dialogue.isOpen) this.dialogue.cancel();
    this.audio?.click();
    this.bookBtn.classList.remove('has-update');
    this.clueBook.open({ fallbackFocus: this.bookBtn });
  }

  openDeduction() {
    if (this.solved || this.deduction.isOpen || this.capture.isOpen) return;

    // 终章先完成「归梦」，再进入最后两问；若玩家取消过归梦，仍会从这里重新进入。
    if (this.level.farewell?.returnOrder && !this.farewellOrderDone) {
      if (this.openFarewellOrder()) return;
    }

    this.dialogue.cancel();
    const opened = this.deduction.open({ fallbackFocus: this.bookBtn });
    if (!opened) {
      this.audio?.deny();
      this.openClueBook();
    }
  }

  openFarewellOrder() {
    const gameId = this.level.farewell?.returnOrder;
    if (!gameId || this.farewellOrderDone || this.capture.isOpen) return false;

    return this.capture.open({
      gameId,
      level: this.level,
      subject: '紫珍',
      kicker: '终章送别',
      skipLabel: '跳过归梦',
      onResolved: () => {
        this.farewellOrderDone = true;
        this.openDeduction();
      },
    });
  }

  handleSolved({ attempts, stamps = 1 }) {
    if (this.solved) return;
    this.solved = true;
    this.onComplete?.(this.level);
    this.clearMirrorNudge();
    this.refreshUI();
    this.deduction.close({ immediate: true, force: true, restoreFocus: false });

    const endingPayload = {
      foundCount: this.clues.count(),
      totalCount: this.clues.total(),
      mirrorUses: this.mirror.activations,
      attempts,
      stamps,
    };
    const openEnding = () => this.ending.open(endingPayload);

    // 终章在两问落印后，先完成「合镜」送别，再进入卷末。
    const closeGameId = this.level.farewell?.afterSolved;
    if (closeGameId) {
      const opened = this.capture.open({
        gameId: closeGameId,
        level: this.level,
        subject: '紫珍',
        kicker: '终章送别',
        skipLabel: '跳过合镜',
        onResolved: openEnding,
      });
      if (opened) return;
    }

    openEnding();
  }

  /* ------------------------------ 界面刷新 ------------------------------ */

  refreshSpotStates() {
    this.hotspotEls.forEach((button, id) => {
      const def = this.hotspotDefs.get(id);
      if (!def) return;
      const normalClueId = def.normal?.clueId;
      const mirrorClueId = def.mirror?.clueId;
      const normalFound = Boolean(normalClueId && this.clues.has(normalClueId));
      const mirrorFound = Boolean(mirrorClueId && this.clues.has(mirrorClueId));
      const hasMirrorClue = Boolean(mirrorClueId);
      const capturePending = Boolean(
        def.capture && hasMirrorClue && !mirrorFound && this.mirror.isActive,
      );

      button.classList.toggle('has-mirror-clue', hasMirrorClue);
      button.classList.toggle('is-normal-found', normalFound);
      button.classList.toggle('is-mirror-found', mirrorFound);
      button.classList.toggle('is-capture-pending', capturePending);

      const hintEl = button.querySelector('[data-spot-hint]');
      if (!hintEl) return;

      let hintText = '轻点调查';
      if (this.mirror.isActive) {
        if (!hasMirrorClue) hintText = '镜中无痕';
        else if (capturePending) hintText = '镜中待定影';
        else hintText = mirrorFound ? (def.capture ? '已定影' : '已照见') : '镜中有异';
      } else if (normalFound) {
        hintText = '已查明';
      }
      hintEl.textContent = hintText;
    });
  }

  refreshUI() {
    const objectives = this.activeSceneDef?.objectives ?? this.level.objectives;
    let stage = 'explore';
    let objectiveText = objectives.explore;
    let mark = '寻';

    if (this.encounterStarted && !this.encounterVisible) {
      stage = 'event';
      objectiveText = objectives.event;
      mark = '候';
    } else if (this.solved) {
      stage = 'done';
      objectiveText = objectives.done;
      mark = '定';
    } else if (this.isPuzzleReady()) {
      stage = 'deduce';
      objectiveText = objectives.deduce;
      mark = '定';
    } else if (this.encounterVisible) {
      stage = 'mirror';
      objectiveText = objectives.mirror;
      mark = '镜';
    }

    if (this.objectiveEl.textContent !== objectiveText) {
      this.objectiveEl.textContent = objectiveText;
    }
    this.objectiveMarkEl.textContent = mark;
    this.root.dataset.stage = stage;

    const found = this.clues.count();
    const total = this.clues.total();
    this.clueCountEl.textContent = String(found);
    this.clueTotalEl.textContent = String(total);
    this.clueBadgeEl.textContent = String(found);
    this.bookBtn.setAttribute('aria-label', `打开线索册，已得 ${found} / ${total} 条线索`);

    if (
      this.isPuzzleReady() &&
      !this.puzzleAnnounced &&
      !this.solved &&
      !this.busy
    ) {
      this.puzzleAnnounced = true;
      this.bookBtn.classList.add('has-update');
      this.showToast({
        seal: '定',
        tone: 'ready',
        label: '关键线索已齐',
        title: '可推镜定论',
        detail: `${this.level.puzzle.required.length}/${this.level.puzzle.required.length} 关键`,
      });
    }

    if (this.solved) {
      this.bookBtn.classList.remove('has-update');
    }
  }

  /* ------------------------------- 提示 ------------------------------- */

  showClueToast(clue) {
    this.showToast({
      seal: clue.category === 'mirror' ? '镜' : '得',
      tone: clue.category,
      label: `录入线索 · ${clue.id}`,
      title: clue.title,
      detail: clue.essential ? '关键' : '旁证',
    });
  }

  showToast({ seal = '得', tone = 'normal', label = '', title = '', detail = '', duration = 3600 }) {
    if (!this.toastStack || this.destroyed) return;

    while (this.toastStack.children.length >= 3) {
      this.toastStack.firstElementChild?.remove();
    }

    const toast = document.createElement('div');
    toast.className = `toast toast--${tone}`;
    toast.innerHTML = `
      <span class="toast__seal" aria-hidden="true">${escapeHtml(seal)}</span>
      <span class="toast__body">
        <small>${escapeHtml(label)}</small>
        <strong>${escapeHtml(title)}</strong>
      </span>
      ${detail ? `<em class="toast__tag">${escapeHtml(detail)}</em>` : ''}
    `;
    this.toastStack.appendChild(toast);

    const timer = window.setTimeout(() => {
      this.toastTimers.delete(timer);
      if (!toast.isConnected) return;
      toast.classList.add('is-leaving');
      window.setTimeout(() => toast.remove(), 360);
    }, duration);
    this.toastTimers.add(timer);
  }

  /* ------------------------------- 键盘 ------------------------------- */

  handleKeydown(event) {
    if (event.defaultPrevented || this.destroyed) return;
    const key = event.key;
    const lower = key.toLowerCase();

    if (!this.introDone) {
      if (key === 'Enter' || key === ' ') {
        event.preventDefault();
        this.finishIntro();
      }
      return;
    }

    if (this.capture.isOpen) {
      if (key === 'Escape') {
        event.preventDefault();
        this.capture.handleEscape();
      }
      return;
    }

    if (event.altKey || event.ctrlKey || event.metaKey) return;

    if (key === 'Escape') {
      if (this.ending.isOpen) return;
      if (this.volumeDialog.isOpen) {
        event.preventDefault();
        this.audio?.click();
        this.volumeDialog.close();
        return;
      }
      if (this.leaveDialog.isOpen) {
        event.preventDefault();
        this.audio?.click();
        this.leaveDialog.close();
        return;
      }
      if (this.deduction.isOpen) {
        event.preventDefault();
        this.deduction.close();
        return;
      }
      if (this.clueBook.isOpen) {
        event.preventDefault();
        this.clueBook.close();
        return;
      }
      if (this.busy) return;
      if (this.dialogue.isOpen) {
        event.preventDefault();
        this.dialogue.cancel();
        return;
      }
      if (this.traceMode) {
        event.preventDefault();
        this.setTraceMode(false);
      }
      return;
    }

    if (
      this.ending.isOpen ||
      this.leaveDialog.isOpen ||
      this.volumeDialog.isOpen ||
      this.deduction.isOpen ||
      this.clueBook.isOpen
    ) {
      return;
    }

    if (this.capture.isOpen) return;

    if (this.busy) {
      if (key === 'Enter' || key === ' ') {
        event.preventDefault();
        this.dialogue.advance();
      }
      return;
    }

    if (this.dialogue.isOpen && (key === 'Enter' || key === ' ')) {
      const target = event.target;
      const onButton = target instanceof Element && Boolean(target.closest('button'));
      if (!onButton) {
        event.preventDefault();
        this.dialogue.advance();
        return;
      }
    }

    if (lower === 'm') {
      event.preventDefault();
      this.toggleMirror();
      return;
    }
    if (lower === 'l') {
      event.preventDefault();
      this.openClueBook();
    }
  }

  destroy() {
    if (this.destroyed) return;
    this.destroyed = true;
    document.removeEventListener('keydown', this.handleKeydownBound);
    window.clearTimeout(this.introHideTimer);
    window.clearTimeout(this.mirrorNudgeTimer);
    for (const timer of this.toastTimers) {
      window.clearTimeout(timer);
    }
    this.toastTimers.clear();

    this.mirror.destroy();
    this.dialogue.destroy();
    this.clueBook.destroy();
    this.deduction.destroy();
    this.capture.destroy();
    this.ending.destroy();
    this.leaveDialog.destroy();
    this.volumeDialog.destroy();
    this.root.remove();
  }
}

export default LevelScene;
