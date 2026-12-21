import { escapeHtml } from '../utils/html.js';
import { assetUrl } from '../utils/assets.js';

/**
 * 通关卷末：
 * - 主视觉默认用显性古镜贴图，可由 ending.mirror 替换（终章使用空镜）；
 * - 真形以墨印文字揭示，不新增精怪立绘；
 * - 显示线索、照镜与落印统计，提供下一关（非终章）/ 重开本回 / 返回卷首。
 */
export class EndingOverlay {
  constructor({
    frame,
    level,
    nextLevel = null,
    audio = null,
    onNext = null,
    onRestart = null,
    onExit = null,
    onVisibilityChange = null,
  }) {
    this.frame = frame;
    this.level = level;
    this.nextLevel = nextLevel;
    this.audio = audio;
    this.onNext = onNext;
    this.onRestart = onRestart;
    this.onExit = onExit;
    this.onVisibilityChange = onVisibilityChange;
    this.isOpen = false;
    this.hideTimer = 0;

    this.root = document.createElement('div');
    this.root.className = `ending${level.ending?.mirrorEmpty ? ' ending--empty' : ''}`;
    this.root.hidden = true;
    this.root.innerHTML = this.template();
    this.frame.appendChild(this.root);

    this.nextBtn = this.root.querySelector('[data-ending="next"]');
    this.replayBtn = this.root.querySelector('[data-ending="replay"]');
    this.exitBtn = this.root.querySelector('[data-ending="exit"]');
    this.cluesEl = this.root.querySelector('[data-ending-clues]');
    this.mirrorEl = this.root.querySelector('[data-ending-mirror]');
    this.attemptsEl = this.root.querySelector('[data-ending-attempts]');
    this.fullCluesEl = this.root.querySelector('[data-ending-full]');

    this.bind();
  }

  template() {
    const ending = this.level.ending;
    const background = assetUrl(this.level.images.background);
    const mirror = assetUrl(ending.mirror ?? this.level.images.mirrorAwake);
    const mirrorAlt = ending.mirrorAlt ?? '显形后的古镜，镜身流转幽蓝光华';

    const truth = ending.truth
      .map(
        (item) => `
          <div class="ending__truth-item">
            <span class="ending__truth-seal" aria-hidden="true">${escapeHtml(item.seal ?? Array.from(item.name)[0])}</span>
            <div>
              <small>${escapeHtml(item.name)}</small>
              <strong>${escapeHtml(item.form)}</strong>
            </div>
          </div>`,
      )
      .join('');

    const lines = ending.lines
      .map(
        (line, index) =>
          `<p class="ending__line" style="--i:${index}">${escapeHtml(line)}</p>`,
      )
      .join('');

    const nextButton = this.nextLevel
      ? `
            <button class="ending__next" type="button" data-ending="next">
              <span class="ending__next-text">
                <small>下一关</small>
                <strong>${escapeHtml(this.nextLevel.title)}</strong>
              </span>
              <i aria-hidden="true">→</i>
            </button>`
      : '';

    return `
      <div class="ending__bg" style="background-image:url('${background}')" aria-hidden="true"></div>
      <div class="ending__veil" aria-hidden="true"></div>
      <div class="ending__rays" aria-hidden="true"></div>

      <div class="ending__inner">
        <div class="ending__mirror">
          <div class="ending__halo" aria-hidden="true"></div>
          <div class="ending__ring" aria-hidden="true"></div>
          <img src="${mirror}" alt="${escapeHtml(mirrorAlt)}" draggable="false" />
        </div>

        <section class="ending__content" aria-labelledby="ending-title">
          <div class="ending__kicker">
            <span>${escapeHtml(ending.kicker)}</span><i></i><span>${escapeHtml(ending.endMark)}</span>
          </div>
          <div class="ending__title-row">
            <h2 id="ending-title">${escapeHtml(ending.title)}</h2>
            <span class="ending__stamp" aria-hidden="true">${escapeHtml(ending.endSeal)}</span>
          </div>

          <div class="ending__truth">
            ${truth}
          </div>

          <div class="ending__lines">
            ${lines}
          </div>

          <div class="ending__stats" aria-label="本回收束">
            <div><span>线索</span><strong data-ending-clues>0/0</strong></div>
            <div><span>拨镜</span><strong data-ending-mirror>0 次</strong></div>
            <div><span>落印</span><strong data-ending-attempts>1 次</strong></div>
            <div><span>古镜</span><strong data-ending-full>真形已照</strong></div>
          </div>

          <div class="ending__actions${this.nextLevel ? ' ending__actions--with-next' : ''}">
            ${nextButton}
            <button class="ending__replay" type="button" data-ending="replay">
              <span>${escapeHtml(ending.replayLabel)}</span><i aria-hidden="true">↺</i>
            </button>
            <button class="ending__exit" type="button" data-ending="exit">
              ${escapeHtml(ending.exitLabel)}
            </button>
          </div>
        </section>
      </div>
    `;
  }

  bind() {
    this.nextBtn?.addEventListener('click', () => {
      this.audio?.click();
      this.onNext?.();
    });
    this.replayBtn.addEventListener('click', () => {
      this.audio?.click();
      this.onRestart?.();
    });
    this.exitBtn.addEventListener('click', () => {
      this.audio?.click();
      this.onExit?.();
    });
  }

  open({ foundCount = 0, totalCount = 0, mirrorUses = 0, attempts = 0, stamps = 1 } = {}) {
    if (this.isOpen) return;
    window.clearTimeout(this.hideTimer);
    this.isOpen = true;
    this.onVisibilityChange?.(true);

    this.cluesEl.textContent = `${foundCount}/${totalCount}`;
    this.mirrorEl.textContent = `${mirrorUses} 次`;
    this.attemptsEl.textContent = `${attempts + stamps} 次`;
    this.fullCluesEl.textContent =
      this.level.ending.fullCluesLabel ?? (foundCount >= totalCount ? '纤毫毕现' : '真形已照');

    this.root.hidden = false;
    requestAnimationFrame(() => {
      if (this.isOpen) this.root.classList.add('is-open');
    });
    window.setTimeout(() => {
      if (this.isOpen) (this.nextBtn ?? this.replayBtn).focus({ preventScroll: true });
    }, 900);
  }

  close({ immediate = false } = {}) {
    if (!this.isOpen) return;
    this.isOpen = false;
    this.root.classList.remove('is-open');
    this.onVisibilityChange?.(false);
    window.clearTimeout(this.hideTimer);
    if (immediate) {
      this.root.hidden = true;
    } else {
      this.hideTimer = window.setTimeout(() => {
        if (!this.isOpen) this.root.hidden = true;
      }, 450);
    }
  }

  destroy() {
    window.clearTimeout(this.hideTimer);
    this.root.remove();
  }
}

export default EndingOverlay;
