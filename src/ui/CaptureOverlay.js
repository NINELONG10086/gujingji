import { getCaptureGame } from '../data/captures.js';
import { mountChannelGame } from './capture/channelGame.js';
import { mountFoxThreadGame } from './capture/foxThreadGame.js';
import { mountGeckoSlidesGame } from './capture/geckoSlidesGame.js';
import { mountMeasureGame } from './capture/measureGame.js';
import { mountMirrorCloseGame } from './capture/mirrorCloseGame.js';
import { mountMoleGame } from './capture/moleGame.js';
import { mountOrderGame } from './capture/orderGame.js';
import { mountSpotGame } from './capture/spotGame.js';
import { mountTrapGame } from './capture/trapGame.js';

const GAME_MOUNTERS = {
  spot: mountSpotGame,
  channels: mountChannelGame,
  foxThreads: mountFoxThreadGame,
  trap: mountTrapGame,
  geckoSlides: mountGeckoSlidesGame,
  order: mountOrderGame,
  measure: mountMeasureGame,
  moles: mountMoleGame,
  mirrorClose: mountMirrorCloseGame,
};

/**
 * CaptureOverlay
 * ------------------------------------------------------------------
 * 妖精「定影」小关卡与终章送别用的统一镜中近景：
 * - 统一标题、进度、反馈与“跳过”入口；
 * - 具体玩法由 src/ui/capture/* 中的独立小关卡挂载；
 * - 成功后的线索录入、对白、结局与进度推进仍由 LevelScene 决定。
 */
export class CaptureOverlay {
  constructor({ frame, audio = null, onVisibilityChange = null }) {
    this.frame = frame;
    this.audio = audio;
    this.onVisibilityChange = onVisibilityChange;

    this.isOpen = false;
    this.resolved = false;
    this.finished = false;
    this.autoSkipping = false;
    this.onResolved = null;
    this.gameId = null;
    this.definition = null;
    this.controller = null;
    this.activeSession = null;
    this.sessions = new Map();
    this.previousFocus = null;
    this.successTimer = 0;
    this.hideTimer = 0;

    this.root = document.createElement('div');
    this.root.className = 'capture';
    this.root.hidden = true;
    this.root.innerHTML = this.template();
    this.frame.appendChild(this.root);

    this.panel = this.root.querySelector('.capture__panel');
    this.kickerEl = this.root.querySelector('[data-capture-kicker]');
    this.titleEl = this.root.querySelector('[data-capture-title]');
    this.sealEl = this.root.querySelector('[data-capture-seal]');
    this.hintEl = this.root.querySelector('[data-capture-hint]');
    this.progressEl = this.root.querySelector('[data-capture-progress]');
    this.stageEl = this.root.querySelector('[data-capture-stage]');
    this.feedbackEl = this.root.querySelector('[data-capture-feedback]');
    this.closeBtn = this.root.querySelector('[data-capture-close]');
    this.skipBtn = this.root.querySelector('[data-capture-skip]');
    this.stampEl = this.root.querySelector('[data-capture-stamp]');
    this.stampTextEl = this.root.querySelector('[data-capture-stamp-text]');

    this.closeBtn.addEventListener('click', () => this.pause());
    this.skipBtn.addEventListener('click', () => this.skip());
  }

  template() {
    return `
      <div class="capture__scrim" aria-hidden="true"></div>
      <section
        class="capture__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="capture-title"
        aria-describedby="capture-hint"
        tabindex="-1"
      >
        <div class="capture__grain" aria-hidden="true"></div>

        <header class="capture__header">
          <p class="capture__kicker">
            <i aria-hidden="true"></i>
            <span data-capture-kicker>镜中定影</span>
            <i aria-hidden="true"></i>
          </p>
          <div class="capture__title-row">
            <h2 id="capture-title" data-capture-title>定影</h2>
            <span class="capture__seal" data-capture-seal aria-hidden="true">影</span>
          </div>
          <p class="capture__hint" id="capture-hint" data-capture-hint></p>
        </header>

        <div class="capture__meta">
          <span class="capture__progress" data-capture-progress role="status" aria-live="polite"></span>
          <span class="capture__meta-note">小关卡可暂收或跳过</span>
        </div>

        <div class="capture__stage" data-capture-stage></div>

        <footer class="capture__footer">
          <p class="capture__feedback" data-capture-feedback role="status" aria-live="polite"></p>
          <button
            class="capture__close"
            type="button"
            data-capture-close
            aria-label="暂收小游戏，稍后继续"
            title="暂收小游戏，进度会保留"
          >
            <span>暂收</span><i aria-hidden="true">×</i>
          </button>
          <button class="capture__skip" type="button" data-capture-skip>
            <span>跳过定影</span><i aria-hidden="true">→</i>
          </button>
        </footer>

        <div class="capture__stamp" data-capture-stamp aria-hidden="true">
          <span data-capture-stamp-text>定</span>
        </div>
      </section>
    `;
  }

  /**
   * @param {object} options
   * @param {string} options.gameId
   * @param {object} [options.level]
   * @param {string} [options.subject]
   * @param {string} [options.kicker]
   * @param {string} [options.skipLabel]
   * @param {(result: {gameId: string, skipped: boolean}) => void} [options.onResolved]
   */
  open({ gameId, level = null, subject = '', kicker = '', skipLabel = '', onResolved = null }) {
    const definition = getCaptureGame(gameId);
    if (!definition || this.isOpen) return false;

    const mounter = GAME_MOUNTERS[definition.type];
    if (!mounter) {
      console.warn(`未知的定影小关卡类型：${definition.type}`);
      return false;
    }

    window.clearTimeout(this.successTimer);
    window.clearTimeout(this.hideTimer);

    this.gameId = gameId;
    this.definition = definition;
    this.level = level;
    this.onResolved = onResolved;
    this.resolved = false;
    this.finished = false;
    this.autoSkipping = false;

    const active = document.activeElement;
    const activeUsable =
      active instanceof HTMLElement &&
      active !== document.body &&
      active.isConnected &&
      !active.closest('[hidden], [inert]');
    this.previousFocus = activeUsable ? active : null;

    this.kickerEl.textContent = `${kicker || definition.kicker || '镜中定影'}${
      subject ? ` · ${subject}` : ''
    }`;
    this.titleEl.textContent = definition.title;
    this.sealEl.textContent = definition.seal ?? '影';
    this.hintEl.textContent = definition.hint ?? '';
    this.skipBtn.querySelector('span').textContent = skipLabel || definition.skipLabel || '跳过定影';
    this.stampTextEl.textContent = definition.successSeal ?? definition.seal ?? '定';
    this.root.classList.remove('is-resolved', 'is-fox-immersive');
    this.stampEl.classList.remove('is-showing');

    const sessionKey = `${level?.id ?? 'global'}:${gameId}`;
    let session = this.sessions.get(sessionKey) ?? null;

    if (!session) {
      this.stageEl.replaceChildren();
      session = {
        key: sessionKey,
        gameId,
        definition,
        controller: null,
        nodes: [],
        progress: definition.initialProgress ?? '',
        feedback: { text: '', tone: 'neutral' },
        pendingSolved: false,
        pendingSkipped: false,
      };
      this.sessions.set(sessionKey, session);
      session.controller = mounter({
        container: this.stageEl,
        definition,
        audio: this.audio,
        setFeedback: (text, tone = 'neutral') => {
          session.feedback = { text, tone };
          if (this.activeSession === session && this.isOpen) this.setFeedback(text, tone);
        },
        setProgress: (text) => {
          session.progress = text;
          if (this.activeSession === session && this.isOpen) this.setProgress(text);
        },
        onSolved: () => {
          if (this.activeSession === session && this.isOpen) this.resolveSuccess();
          else session.pendingSolved = true;
        },
        finishSkipped: () => {
          if (this.activeSession === session && this.isOpen) this.finish({ skipped: true });
          else session.pendingSkipped = true;
        },
      });
      this.activeSession = session;
    } else {
      this.activeSession = session;
      this.stageEl.replaceChildren(...session.nodes);
      session.nodes = [];
    }

    this.controller = session.controller;
    this.setProgress(session.progress ?? definition.initialProgress ?? '');
    this.setFeedback(session.feedback?.text ?? '', session.feedback?.tone ?? 'neutral');
    this.skipBtn.disabled = Boolean(session.pendingSolved || session.pendingSkipped);
    this.closeBtn.disabled = false;

    this.isOpen = true;
    this.root.hidden = false;
    this.root.style.setProperty('--capture-accent', this.accentFor(definition));
    this.onVisibilityChange?.(true);
    this.controller?.resume?.();

    requestAnimationFrame(() => {
      if (!this.isOpen) return;
      this.root.classList.add('is-open');
      this.panel.focus({ preventScroll: true });
      if (session.pendingSolved) {
        this.resolveSuccess();
      } else if (session.pendingSkipped) {
        this.finish({ skipped: true });
      }
    });

    if (level) {
      this.root.dataset.level = level.id;
    } else {
      delete this.root.dataset.level;
    }
    return true;
  }

  accentFor(definition) {
    if (
      definition.type === 'mirrorClose' ||
      definition.type === 'order' ||
      definition.type === 'measure' ||
      definition.type === 'foxThreads'
    ) {
      return 'amber';
    }
    if (definition.type === 'moles' || definition.type === 'trap' || definition.type === 'geckoSlides') {
      return 'mirror';
    }
    return 'ink';
  }

  setFeedback(text, tone = 'neutral') {
    this.feedbackEl.textContent = text ?? '';
    this.feedbackEl.classList.toggle('is-error', tone === 'error');
    this.feedbackEl.classList.toggle('is-success', tone === 'success');
  }

  setProgress(text) {
    if (text == null) return;
    this.progressEl.textContent = String(text);
  }

  resolveSuccess() {
    if (this.resolved) return;
    this.autoSkipping = false;
    this.resolved = true;
    this.root.classList.add('is-resolved');
    this.stampEl.classList.add('is-showing');
    this.skipBtn.disabled = true;
    this.closeBtn.disabled = true;
    this.audio?.success();
    window.clearTimeout(this.successTimer);
    this.successTimer = window.setTimeout(() => this.finish({ skipped: false }), 720);
  }

  skip() {
    if (!this.isOpen || this.resolved || this.autoSkipping) return;
    if (this.controller?.requestSkip) {
      this.audio?.click();
      this.autoSkipping = true;
      this.skipBtn.disabled = true;
      this.closeBtn.disabled = true;
      const handled = this.controller.requestSkip();
      if (handled === false) {
        this.autoSkipping = false;
        this.skipBtn.disabled = false;
        this.closeBtn.disabled = false;
      }
      return;
    }
    this.audio?.click();
    this.finish({ skipped: true });
  }

  /** 暂收当前小游戏：不结算、不跳过，把控制器与 DOM 存进会话表，稍后原样续玩。 */
  pause() {
    if (!this.isOpen || this.resolved || this.autoSkipping) return;
    if (this.controller?.canPause && !this.controller.canPause()) {
      this.setFeedback('这一段还没走完，稍等一下再暂收。', 'neutral');
      this.audio?.deny();
      return;
    }
    this.audio?.click();
    this.pauseActiveSession();
  }

  cancel() {
    if (!this.isOpen || this.resolved || this.autoSkipping) return;
    this.pause();
  }

  handleEscape() {
    if (!this.isOpen || this.autoSkipping) return;
    if (this.definition?.escapeBehavior === 'skip') {
      this.skip();
      return;
    }
    this.cancel();
  }

  pauseActiveSession() {
    const session = this.activeSession;
    if (!session) return;

    session.nodes = [...this.stageEl.childNodes];
    this.stageEl.replaceChildren();
    this.activeSession = null;
    this.controller = null;
    this.isOpen = false;
    this.root.classList.remove('is-open', 'is-fox-immersive');
    this.onVisibilityChange?.(false);
    window.clearTimeout(this.successTimer);
    window.clearTimeout(this.hideTimer);
    this.root.hidden = true;
    this.resolved = false;
    this.autoSkipping = false;
    if (this.previousFocus?.isConnected) {
      this.previousFocus.focus({ preventScroll: true });
    }
    this.previousFocus = null;
    this.onResolved = null;
  }

  discardActiveSession() {
    const session = this.activeSession;
    if (session) {
      this.sessions.delete(session.key);
      session.controller?.destroy?.();
    }
    this.activeSession = null;
    this.controller = null;
    this.stageEl.replaceChildren();
  }

  finish({ skipped }) {
    if (this.finished) return;
    this.finished = true;
    this.autoSkipping = false;
    const callback = this.onResolved;
    const result = { gameId: this.gameId, skipped: Boolean(skipped) };
    this.discardActiveSession();
    this.hideOverlay();
    callback?.(result);
  }

  hideOverlay() {
    this.autoSkipping = false;
    this.isOpen = false;
    this.root.classList.remove('is-open', 'is-fox-immersive');
    this.onVisibilityChange?.(false);
    window.clearTimeout(this.hideTimer);
    this.root.hidden = true;
    if (this.previousFocus?.isConnected) {
      this.previousFocus.focus({ preventScroll: true });
    }
    this.previousFocus = null;
    this.onResolved = null;
  }

  destroy() {
    window.clearTimeout(this.successTimer);
    window.clearTimeout(this.hideTimer);
    this.sessions.forEach((session) => session.controller?.destroy?.());
    this.sessions.clear();
    this.activeSession = null;
    this.controller = null;
    this.stageEl.replaceChildren();
    this.root.remove();
  }
}

export default CaptureOverlay;
