import { assetUrl } from '../../utils/assets.js';
import { escapeHtml } from '../../utils/html.js';

/**
 * 硕鼠「镜光打地鼠」：墙脚暗孔，肥影探头，镜光照中五次即定影。
 * 不限总时长、不扣命；没照中时它只是缩回去，过一会儿再探头。
 */
export function mountMoleGame({
  container,
  definition,
  audio = null,
  setFeedback,
  setProgress,
  onSolved,
}) {
  const holes = definition.holes ?? [];
  const targetHits = definition.hits ?? 5;
  const holeButtons = new Map();

  let hits = 0;
  let activeHole = null;
  let resolved = false;
  let popTimer = 0;
  let hideTimer = 0;

  container.innerHTML = `
    <div class="capture-moles">
      <div class="capture-moles__scene">
        <img
          class="capture-moles__bg"
          src="${escapeHtml(assetUrl(definition.background))}"
          alt=""
          aria-hidden="true"
          draggable="false"
        />
        <div class="capture-moles__shade" aria-hidden="true"></div>
        ${holes
          .map(
            (hole) => `
              <button
                class="capture-moles__hole"
                type="button"
                data-mole-hole="${escapeHtml(hole.id)}"
                aria-label="墙脚暗孔"
                style="left:${hole.x}%;top:${hole.y}%;width:${hole.w}%;height:${hole.h}%"
              >
                <span class="capture-moles__hole-mouth" aria-hidden="true"></span>
                <img
                  class="capture-moles__rat"
                  src="${escapeHtml(assetUrl(definition.ratSprite))}"
                  alt=""
                  aria-hidden="true"
                  draggable="false"
                />
              </button>`,
          )
          .join('')}
        <div class="capture-moles__lens" aria-hidden="true"></div>
        <span class="capture-moles__count" aria-hidden="true">
          <strong data-mole-hits>0</strong><i>/</i><span>${targetHits}</span>
        </span>
      </div>
    </div>
  `;

  const sceneEl = container.querySelector('.capture-moles__scene');
  const hitsEl = container.querySelector('[data-mole-hits]');
  const lensEl = container.querySelector('.capture-moles__lens');

  setProgress(definition.initialProgress ?? `已照中 0 / ${targetHits}`);
  setFeedback('', 'neutral');

  [...container.querySelectorAll('[data-mole-hole]')].forEach((button) => {
    holeButtons.set(button.dataset.moleHole, button);
    button.addEventListener('click', () => {
      if (resolved) return;
      if (button !== activeHole) {
        audio?.deny();
        setFeedback('那里还没有动静。等它探头，再用镜光照。', 'error');
        return;
      }
      registerHit(button);
    });
  });

  function schedulePop(delay) {
    window.clearTimeout(popTimer);
    window.clearTimeout(hideTimer);
    if (resolved) return;
    popTimer = window.setTimeout(() => {
      if (resolved) return;
      const available = holes.filter(
        (hole) => hole.id !== activeHole?.dataset.moleHole,
      );
      const next = available[Math.floor(Math.random() * available.length)] ?? holes[0];
      activeHole = holeButtons.get(next.id) ?? null;
      if (!activeHole) return;
      activeHole.classList.add('is-up');
      hideTimer = window.setTimeout(() => {
        if (resolved) return;
        activeHole?.classList.remove('is-up');
        activeHole = null;
        schedulePop(definition.gapMs ?? 420);
      }, definition.popMs ?? 1500);
    }, delay);
  }

  function registerHit(button) {
    hits += 1;
    hitsEl.textContent = String(hits);
    audio?.select();
    button.classList.remove('is-up');
    activeHole = null;
    window.clearTimeout(hideTimer);
    setProgress(`已照中 ${hits} / ${targetHits}`);
    setFeedback('镜光照中一只。', 'neutral');

    if (hits >= targetHits) {
      resolved = true;
      sceneEl.classList.add('is-resolved');
      setProgress('已定影');
      setFeedback(definition.successMessage, 'success');
      onSolved?.();
      return;
    }

    schedulePop(definition.gapMs ?? 420);
  }

  sceneEl.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch') return;
    const rect = sceneEl.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    lensEl.style.left = `${x}%`;
    lensEl.style.top = `${y}%`;
    lensEl.classList.add('is-visible');
  });
  sceneEl.addEventListener('pointerleave', () => {
    lensEl.classList.remove('is-visible');
  });

  schedulePop(650);

  return {
    destroy() {
      resolved = true;
      window.clearTimeout(popTimer);
      window.clearTimeout(hideTimer);
    },
  };
}
