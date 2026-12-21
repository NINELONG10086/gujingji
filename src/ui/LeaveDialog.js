import { escapeHtml } from '../utils/html.js';

/**
 * LeaveDialog
 * ------------------------------------------------------------------
 * 关卡内的「归卷」确认：
 * - 在关卡进行到一半时，给玩家一个不丢进度的反悔入口；
 * - 继续调查 / Esc 回到当前场景；确认后才真正返回卷首；
 * - 与线索册、推镜定论共用同一套纸页视觉与无障碍约定。
 */
export class LeaveDialog {
  constructor({ frame, level, audio = null, onExit = null, onVisibilityChange = null }) {
    this.frame = frame;
    this.level = level;
    this.audio = audio;
    this.onExit = onExit;
    this.onVisibilityChange = onVisibilityChange;

    this.isOpen = false;
    this.hideTimer = 0;
    this.previousFocus = null;

    this.root = document.createElement('div');
    this.root.className = 'leave';
    this.root.hidden = true;
    this.root.innerHTML = this.template();
    this.frame.appendChild(this.root);

    this.panel = this.root.querySelector('.leave__panel');
    this.stayBtn = this.root.querySelector('[data-leave-stay]');
    this.exitBtn = this.root.querySelector('[data-leave-exit]');

    this.bind();
  }

  template() {
    const leave = this.level.leave ?? {};
    return `
      <div class="leave__scrim" data-leave-close aria-hidden="true"></div>
      <section
        class="leave__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="leave-title"
        aria-describedby="leave-desc"
        tabindex="-1"
      >
        <span class="leave__seal" aria-hidden="true">归</span>
        <p class="leave__kicker">${escapeHtml(this.level.chapter)} · ${escapeHtml(this.level.title)}</p>
        <h2 id="leave-title">${escapeHtml(leave.title ?? '暂别此回？')}</h2>
        <p class="leave__text" id="leave-desc">${escapeHtml(leave.text ?? '此时归卷，本回尚未完成的调查与线索不会保留。')}</p>
        <p class="leave__sub">${escapeHtml(leave.sub ?? '此间未明，故事也许还在等你。')}</p>
        <div class="leave__actions">
          <button class="leave__stay" type="button" data-leave-close data-leave-stay>继续调查</button>
          <button class="leave__exit" type="button" data-leave-exit>返回卷首</button>
        </div>
      </section>
    `;
  }

  bind() {
    this.root.querySelectorAll('[data-leave-close]').forEach((element) => {
      element.addEventListener('click', () => {
        if (!this.isOpen) return;
        this.audio?.click();
        this.close();
      });
    });

    this.exitBtn.addEventListener('click', () => {
      if (!this.isOpen) return;
      this.audio?.click();
      this.confirm();
    });
  }

  open({ fallbackFocus = null } = {}) {
    if (this.isOpen) return false;
    window.clearTimeout(this.hideTimer);

    const active = document.activeElement;
    const activeUsable =
      active instanceof HTMLElement &&
      active !== document.body &&
      active.isConnected &&
      !active.closest('[hidden], [inert]');
    this.previousFocus = activeUsable ? active : fallbackFocus;

    this.isOpen = true;
    this.root.hidden = false;
    this.onVisibilityChange?.(true);

    requestAnimationFrame(() => {
      if (!this.isOpen) return;
      this.root.classList.add('is-open');
      this.stayBtn.focus({ preventScroll: true });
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

  confirm() {
    if (!this.isOpen) return;
    // 保持弹层与背景锁定，直到 main.js 换场并销毁本场景；避免墨幕落下期间键盘仍能操作
    this.onExit?.();
  }

  destroy() {
    window.clearTimeout(this.hideTimer);
    this.root.remove();
  }
}

export default LeaveDialog;
