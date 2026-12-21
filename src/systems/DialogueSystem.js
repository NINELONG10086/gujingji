/**
 * DialogueSystem
 * ------------------------------------------------------------------
 * 负责底部调查反馈 / 人物对白的逐字显示与队列推进。
 * 线索判定、场景状态不在这里处理。
 *
 * 用法：
 *   dialogue.play([{ speaker, tone, text }], { onDone })
 *   dialogue.advance()   // 点击、空格或回车
 *   dialogue.cancel()    // 直接收起（打开线索册等界面时使用）
 */
const SEALS = {
  王勣: '王',
  王度: '度',
  山公: '山',
  毛生: '毛',
  大姐: '大',
  二姐: '二',
  小妹: '小',
  苏宾: '苏',
  张琦: '琦',
  张女: '女',
  戴冠郎: '冠',
  程雄: '程',
  鹦鹉: '鹦',
  张龙驹: '驹',
  紫珍: '珍',
  古镜: '镜',
  旁白: '旁',
};

export class DialogueSystem {
  constructor({ element, audio = null, onVisibilityChange = null }) {
    this.root = element;
    this.audio = audio;
    this.onVisibilityChange = onVisibilityChange;

    this.queue = [];
    this.index = 0;
    this.currentLine = null;
    this.characters = [];
    this.typedCount = 0;
    this.typing = false;
    this.isOpen = false;
    this.onDone = null;

    this.rafId = 0;
    this.hideTimer = 0;
    this.callbackTimer = 0;

    this.build();
    this.bind();
  }

  build() {
    this.root.innerHTML = `
      <div class="dialogue__box" role="button" tabindex="0" aria-label="调查反馈，轻点或按回车继续">
        <div class="dialogue__seal" data-dialogue-seal aria-hidden="true">旁</div>
        <div class="dialogue__content">
          <div class="dialogue__speaker" data-dialogue-speaker>旁白</div>
          <p class="dialogue__text" data-dialogue-text></p>
        </div>
        <span class="dialogue__continue" data-dialogue-continue aria-hidden="true">轻点继续</span>
      </div>
    `;
    this.box = this.root.querySelector('.dialogue__box');
    this.sealEl = this.root.querySelector('[data-dialogue-seal]');
    this.speakerEl = this.root.querySelector('[data-dialogue-speaker]');
    this.textEl = this.root.querySelector('[data-dialogue-text]');
    this.continueEl = this.root.querySelector('[data-dialogue-continue]');
  }

  bind() {
    this.box.addEventListener('click', () => this.advance());
  }

  play(lines, { onDone = null } = {}) {
    const normalized = (Array.isArray(lines) ? lines : [lines]).filter(
      (line) => line && line.text,
    );
    if (!normalized.length) {
      onDone?.();
      return;
    }

    window.clearTimeout(this.hideTimer);
    this.cancelTyping();

    this.queue = normalized;
    this.index = 0;
    this.onDone = onDone;
    this.isOpen = true;

    this.root.hidden = false;
    this.root.classList.add('is-open');
    this.onVisibilityChange?.(true);
    this.renderLine();
  }

  renderLine() {
    const line = this.queue[this.index];
    if (!line) {
      this.close();
      return;
    }

    this.currentLine = line;
    this.root.dataset.tone = line.tone ?? 'default';
    this.root.dataset.speaker = line.speaker ?? '';
    this.sealEl.textContent = SEALS[line.speaker] ?? Array.from(line.speaker ?? '旁')[0] ?? '旁';
    this.speakerEl.textContent = line.speaker ?? '旁白';
    this.waitingLabel = this.index < this.queue.length - 1 ? '轻点继续' : '合卷';
    this.startTyping(line.text);
  }

  startTyping(text) {
    this.cancelTyping();
    this.characters = Array.from(text);
    this.typedCount = 0;
    this.typing = true;
    this.textEl.textContent = '';
    this.box.setAttribute('aria-busy', 'true');
    this.continueEl.textContent = '轻点显字';
    this.continueEl.classList.remove('is-ready');

    const msPerCharacter = this.currentLine?.tone === 'narrator' ? 26 : 31;
    let lastTime = performance.now();

    const tick = (now) => {
      if (!this.typing) return;
      const due = Math.floor((now - lastTime) / msPerCharacter);
      if (due > 0) {
        this.typedCount = Math.min(this.characters.length, this.typedCount + due);
        this.textEl.textContent = this.characters.slice(0, this.typedCount).join('');
        lastTime += due * msPerCharacter;
        if (this.typedCount >= this.characters.length) {
          this.finishTyping();
          return;
        }
      }
      this.rafId = requestAnimationFrame(tick);
    };

    this.rafId = requestAnimationFrame(tick);
  }

  finishTyping() {
    this.cancelTyping();
    this.typing = false;
    this.textEl.textContent = this.characters.join('');
    this.typedCount = this.characters.length;
    this.box.setAttribute('aria-busy', 'false');
    this.continueEl.textContent = this.waitingLabel ?? '合卷';
    this.continueEl.classList.add('is-ready');
  }

  cancelTyping() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
    this.typing = false;
  }

  advance() {
    if (!this.isOpen) return;

    if (this.typing) {
      this.finishTyping();
      return;
    }

    if (this.index < this.queue.length - 1) {
      this.index += 1;
      this.renderLine();
      return;
    }

    this.close();
  }

  close() {
    if (!this.isOpen) return;

    this.cancelTyping();
    this.isOpen = false;
    this.typing = false;
    this.root.classList.remove('is-open');

    const callback = this.onDone;
    this.onDone = null;
    this.queue = [];
    this.currentLine = null;

    window.clearTimeout(this.hideTimer);
    this.hideTimer = window.setTimeout(() => {
      if (!this.isOpen) {
        this.root.hidden = true;
        this.onVisibilityChange?.(false);
      }
    }, 260);

    if (callback) {
      window.clearTimeout(this.callbackTimer);
      this.callbackTimer = window.setTimeout(() => {
        if (!this.isOpen) callback();
      }, 170);
    }
  }

  cancel() {
    if (!this.isOpen) return;
    this.cancelTyping();
    window.clearTimeout(this.hideTimer);
    window.clearTimeout(this.callbackTimer);
    this.isOpen = false;
    this.typing = false;
    this.queue = [];
    this.currentLine = null;
    this.onDone = null;
    this.root.classList.remove('is-open');
    this.root.hidden = true;
    this.onVisibilityChange?.(false);
  }

  destroy() {
    this.cancel();
    window.clearTimeout(this.hideTimer);
    window.clearTimeout(this.callbackTimer);
  }
}

export default DialogueSystem;
