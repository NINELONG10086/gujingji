/**
 * MirrorSystem
 * ------------------------------------------------------------------
 * 管理「肉眼视角 / 镜中视角」的切换与视觉状态：
 * - 给场景根节点添加 / 移除 `.is-mirror`，由 CSS 完成降饱和、冷色滤镜与镜光层；
 * - 切换右上角古镜贴图（ancient-mirror ↔ ancient-mirror-awake）；
 * - 在场景中维护一团跟随鼠标的柔和镜光；
 * - 触发切换时的镜光闪烁，并统计照镜次数。
 *
 * 它不负责线索判定——那是 ClueSystem 与 LevelScene 的职责。
 */
export class MirrorSystem {
  constructor({ frame, button, lens, flash, audio, onChange }) {
    this.frame = frame;
    this.button = button;
    this.lensEl = lens;
    this.flashEl = flash;
    this.audio = audio;
    this.onChange = onChange;

    this.active = false;
    this.activations = 0;

    this.labelEl = button?.querySelector('[data-mirror-label]') ?? null;
    this.normalArt = button?.querySelector('[data-mirror-art="normal"]') ?? null;
    this.awakeArt = button?.querySelector('[data-mirror-art="awake"]') ?? null;

    this.handleButtonClick = () => this.toggle();
    this.handlePointerMove = (event) => this.moveLens(event);
    this.handlePointerLeave = () => this.frame.classList.add('is-lens-hidden');

    button?.addEventListener('click', this.handleButtonClick);
    frame?.addEventListener('pointermove', this.handlePointerMove);
    frame?.addEventListener('pointerleave', this.handlePointerLeave);
  }

  get isActive() {
    return this.active;
  }

  toggle() {
    return this.setActive(!this.active);
  }

  setActive(nextState, { silent = false } = {}) {
    const next = Boolean(nextState);
    if (next === this.active) return this.active;

    this.active = next;
    this.frame.classList.toggle('is-mirror', next);
    this.frame.classList.toggle('is-lens-hidden', !next);
    this.button?.classList.toggle('is-active', next);
    this.button?.setAttribute('aria-pressed', String(next));

    if (this.labelEl) {
      this.labelEl.textContent = next ? '镜中照见' : '拨镜照见';
    }
    this.button?.setAttribute(
      'aria-label',
      next ? '收起古镜，恢复肉眼视角' : '拨动古镜，照见肉眼难辨之物',
    );

    if (this.normalArt && this.awakeArt) {
      this.normalArt.setAttribute('aria-hidden', String(next));
      this.awakeArt.setAttribute('aria-hidden', String(!next));
    }

    if (this.flashEl) {
      this.flashEl.dataset.mode = next ? 'on' : 'off';
      this.flashEl.classList.remove('is-flashing');
      // 强制回流，以便连续切换时重播动画
      void this.flashEl.offsetWidth;
      this.flashEl.classList.add('is-flashing');
    }

    if (next) {
      this.activations += 1;
      this.centerLens();
    }

    if (!silent) {
      this.audio?.mirror({ active: next });
    }
    this.onChange?.(next, { activations: this.activations });

    return this.active;
  }

  centerLens() {
    if (!this.lensEl) return;
    this.lensEl.style.setProperty('--lens-x', '54%');
    this.lensEl.style.setProperty('--lens-y', '48%');
  }

  moveLens(event) {
    if (!this.active || !this.lensEl) return;
    const rect = this.frame.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    this.frame.classList.remove('is-lens-hidden');
    this.lensEl.style.setProperty('--lens-x', `${x.toFixed(2)}%`);
    this.lensEl.style.setProperty('--lens-y', `${y.toFixed(2)}%`);
  }

  destroy() {
    this.button?.removeEventListener('click', this.handleButtonClick);
    this.frame?.removeEventListener('pointermove', this.handlePointerMove);
    this.frame?.removeEventListener('pointerleave', this.handlePointerLeave);
  }
}

export default MirrorSystem;
