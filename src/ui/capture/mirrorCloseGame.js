import { assetUrl } from '../../utils/assets.js';
import { escapeHtml } from '../../utils/html.js';

/**
 * 紫珍「合镜」：按住按钮，把最后一缕镜光收入匣中。
 * 没有失败；松手只会让进度退回，可以重按；也可在覆盖层直接跳过。
 */
export function mountMirrorCloseGame({
  container,
  definition,
  audio = null,
  setFeedback,
  setProgress,
  onSolved,
}) {
  const holdDuration = definition.holdDuration ?? 1400;

  let resolved = false;
  let holding = false;
  let holdTimer = 0;
  let rafId = 0;
  let startedAt = 0;

  container.innerHTML = `
    <div class="capture-close">
      <div class="capture-close__mirror">
        <div class="capture-close__halo" aria-hidden="true"></div>
        <img
          class="capture-close__image"
          src="${escapeHtml(assetUrl(definition.image))}"
          alt="镜匣中的古镜"
          draggable="false"
        />
        <span class="capture-close__shade" aria-hidden="true"></span>
      </div>
      <div class="capture-close__control">
        <button class="capture-close__hold" type="button" data-mirror-hold>
          <span class="capture-close__hold-label">按住合镜</span>
          <span class="capture-close__hold-bar" aria-hidden="true"><i data-hold-progress></i></span>
        </button>
        <p class="capture-close__note">镜光收尽，便送她离开。</p>
      </div>
    </div>
  `;

  const root = container.querySelector('.capture-close');
  const holdBtn = container.querySelector('[data-mirror-hold]');
  const progressEl = container.querySelector('[data-hold-progress]');

  setProgress(definition.initialProgress ?? '镜光未收');
  setFeedback('', 'neutral');

  function paintProgress(progress) {
    progressEl.style.width = `${Math.min(100, Math.max(0, progress * 100))}%`;
  }

  function finish() {
    resolved = true;
    holding = false;
    window.clearTimeout(holdTimer);
    window.cancelAnimationFrame(rafId);
    paintProgress(1);
    root.classList.remove('is-holding');
    root.classList.add('is-closed');
    holdBtn.disabled = true;
    setProgress('镜光已合');
    setFeedback(definition.successMessage, 'success');
    audio?.event();
    onSolved?.();
  }

  function beginHold() {
    if (resolved || holding) return;
    holding = true;
    startedAt = performance.now();
    root.classList.add('is-holding');
    setFeedback('镜光正在收拢……', 'neutral');
    audio?.select();

    const tick = (now) => {
      if (!holding || resolved) return;
      const progress = (now - startedAt) / holdDuration;
      paintProgress(progress);
      if (progress >= 1) {
        finish();
        return;
      }
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
    holdTimer = window.setTimeout(finish, holdDuration + 80);
  }

  function cancelHold() {
    if (resolved || !holding) return;
    holding = false;
    window.clearTimeout(holdTimer);
    window.cancelAnimationFrame(rafId);
    root.classList.remove('is-holding');
    paintProgress(0);
    setFeedback('镜光还未收尽，再按住片刻。', 'error');
    audio?.deny();
  }

  holdBtn.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    try {
      holdBtn.setPointerCapture?.(event.pointerId);
    } catch {
      /* 合成事件或旧浏览器不支持指针捕获时，仍可按住 */
    }
    beginHold();
  });
  holdBtn.addEventListener('pointerup', cancelHold);
  holdBtn.addEventListener('pointercancel', cancelHold);

  holdBtn.addEventListener('keydown', (event) => {
    if (event.repeat) return;
    if (event.key !== ' ' && event.key !== 'Enter') return;
    event.preventDefault();
    beginHold();
  });
  holdBtn.addEventListener('keyup', (event) => {
    if (event.key !== ' ' && event.key !== 'Enter') return;
    event.preventDefault();
    cancelHold();
  });
  holdBtn.addEventListener('blur', cancelHold);

  return {
    destroy() {
      resolved = true;
      holding = false;
      window.clearTimeout(holdTimer);
      window.cancelAnimationFrame(rafId);
    },
  };
}
