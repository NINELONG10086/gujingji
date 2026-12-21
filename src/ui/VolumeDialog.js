/**
 * VolumeDialog
 * ------------------------------------------------------------------
 * 卷首与关卡共用的「调音」纸页：
 * - 背景音乐与交互音效两条滑杆，0–100% 即时生效；
 * - 全局静音 / 恢复；静音时拖动滑杆会自动恢复声音；
 * - 数值交给 AudioSystem 写入 localStorage，刷新后仍保留。
 */
export class VolumeDialog {
  constructor({ frame, audio = null, onChange = null, onVisibilityChange = null }) {
    this.frame = frame;
    this.audio = audio;
    this.onChange = onChange;
    this.onVisibilityChange = onVisibilityChange;

    this.isOpen = false;
    this.hideTimer = 0;
    this.previousFocus = null;
    this.lastPreviewAt = 0;

    this.root = document.createElement('div');
    this.root.className = 'volume';
    this.root.hidden = true;
    this.root.innerHTML = this.template();
    this.frame.appendChild(this.root);

    this.panel = this.root.querySelector('.volume__panel');
    this.musicSlider = this.root.querySelector('[data-volume-music]');
    this.sfxSlider = this.root.querySelector('[data-volume-sfx]');
    this.musicValueEl = this.root.querySelector('[data-volume-music-value]');
    this.sfxValueEl = this.root.querySelector('[data-volume-sfx-value]');
    this.muteBtn = this.root.querySelector('[data-volume-mute]');
    this.muteLabelEl = this.root.querySelector('[data-volume-mute-label]');
    this.muteMarkEl = this.root.querySelector('[data-volume-mute-mark]');

    this.bind();
    this.syncUI();
  }

  template() {
    return `
      <div class="volume__scrim" data-volume-close aria-hidden="true"></div>
      <section
        class="volume__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="volume-title"
        aria-describedby="volume-desc"
        tabindex="-1"
      >
        <button class="volume__close" type="button" data-volume-close aria-label="合上调音面板">
          <span>合卷</span><i aria-hidden="true">×</i>
        </button>

        <header class="volume__header">
          <span class="volume__seal" aria-hidden="true">音</span>
          <div class="volume__heading">
            <p class="volume__kicker">声律 · 调音</p>
            <h2 id="volume-title">调音</h2>
            <p class="volume__sub" id="volume-desc">背景音乐与交互音效，可在此分别调节。</p>
          </div>
        </header>

        <div class="volume__rows">
          <div class="volume-row">
            <div class="volume-row__head">
              <label for="volume-music">背景音乐</label>
              <output for="volume-music" data-volume-music-value>65%</output>
            </div>
            <input
              class="volume-slider"
              id="volume-music"
              data-volume-music
              type="range"
              min="0"
              max="100"
              step="1"
              value="65"
              aria-label="背景音乐音量"
            />
            <div class="volume-row__scale" aria-hidden="true"><span>静</span><span>响</span></div>
          </div>

          <div class="volume-row">
            <div class="volume-row__head">
              <label for="volume-sfx">交互音效</label>
              <output for="volume-sfx" data-volume-sfx-value>90%</output>
            </div>
            <input
              class="volume-slider"
              id="volume-sfx"
              data-volume-sfx
              type="range"
              min="0"
              max="100"
              step="1"
              value="90"
              aria-label="交互音效音量"
            />
            <div class="volume-row__scale" aria-hidden="true"><span>静</span><span>响</span></div>
          </div>
        </div>

        <p class="volume__hint">拖动滑块即时生效，调节结果会保存在本机。</p>

        <div class="volume__actions">
          <button class="volume__mute" type="button" data-volume-mute aria-pressed="false">
            <span class="volume__mute-mark" data-volume-mute-mark aria-hidden="true">声</span>
            <span data-volume-mute-label>全部静音</span>
          </button>
          <button class="volume__done" type="button" data-volume-close>完毕</button>
        </div>
      </section>
    `;
  }

  bind() {
    this.root.querySelectorAll('[data-volume-close]').forEach((element) => {
      element.addEventListener('click', () => {
        if (!this.isOpen) return;
        this.audio?.click();
        this.close();
      });
    });

    this.musicSlider.addEventListener('input', () => {
      if (!this.isOpen) return;
      this.audio?.setMusicVolume(Number(this.musicSlider.value) / 100);
      this.afterChange();
    });

    this.sfxSlider.addEventListener('input', () => {
      if (!this.isOpen) return;
      this.audio?.setSfxVolume(Number(this.sfxSlider.value) / 100);
      this.afterChange();

      const now = performance.now();
      if (now - this.lastPreviewAt > 150) {
        this.lastPreviewAt = now;
        this.audio?.select();
      }
    });

    this.muteBtn.addEventListener('click', () => {
      if (!this.isOpen || !this.audio) return;
      this.audio.ensure();
      this.audio.toggleMuted();
      if (!this.audio.muted) this.audio.startMusic();
      this.syncUI();
      this.onChange?.();
      this.audio.click();
    });
  }

  afterChange() {
    this.syncUI();
    this.onChange?.();
  }

  syncUI() {
    const musicPercent = Math.round((this.audio?.musicVolume ?? 0.65) * 100);
    const sfxPercent = Math.round((this.audio?.sfxVolume ?? 0.9) * 100);

    this.musicSlider.value = String(musicPercent);
    this.sfxSlider.value = String(sfxPercent);
    this.musicSlider.style.setProperty('--fill', `${musicPercent}%`);
    this.sfxSlider.style.setProperty('--fill', `${sfxPercent}%`);
    this.musicValueEl.textContent = `${musicPercent}%`;
    this.sfxValueEl.textContent = `${sfxPercent}%`;

    const muted = Boolean(this.audio?.muted);
    this.muteBtn.setAttribute('aria-pressed', String(muted));
    this.muteBtn.classList.toggle('is-muted', muted);
    this.panel.classList.toggle('is-muted', muted);
    if (this.muteLabelEl) this.muteLabelEl.textContent = muted ? '恢复声音' : '全部静音';
    if (this.muteMarkEl) this.muteMarkEl.textContent = muted ? '静' : '声';
  }

  open({ fallbackFocus = null } = {}) {
    if (this.isOpen) return false;
    window.clearTimeout(this.hideTimer);

    this.audio?.ensure();
    this.audio?.startMusic();

    const active = document.activeElement;
    const activeUsable =
      active instanceof HTMLElement &&
      active !== document.body &&
      active.isConnected &&
      !active.closest('[hidden], [inert]');
    this.previousFocus = activeUsable ? active : fallbackFocus;

    this.isOpen = true;
    this.syncUI();
    this.root.hidden = false;
    this.onVisibilityChange?.(true);

    requestAnimationFrame(() => {
      if (!this.isOpen) return;
      this.root.classList.add('is-open');
      this.musicSlider.focus({ preventScroll: true });
    });
    return true;
  }

  close({ immediate = false, restoreFocus = true } = {}) {
    if (!this.isOpen) return;
    this.isOpen = false;
    this.root.classList.remove('is-open');
    this.onVisibilityChange?.(false);
    window.clearTimeout(this.hideTimer);

    const finish = () => {
      if (!this.isOpen) this.root.hidden = true;
      if (restoreFocus && this.previousFocus?.isConnected) {
        this.previousFocus.focus({ preventScroll: true });
      }
    };

    if (immediate) {
      finish();
    } else {
      this.hideTimer = window.setTimeout(finish, 300);
    }
  }

  destroy() {
    window.clearTimeout(this.hideTimer);
    this.root.remove();
  }
}

export default VolumeDialog;
