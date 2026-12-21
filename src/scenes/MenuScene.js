import { VolumeDialog } from '../ui/VolumeDialog.js';
import { assetUrl } from '../utils/assets.js';
import { escapeHtml } from '../utils/html.js';

const DEMO_VERSION = 'v0.6';

const CHINESE_NUMBERS = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];

function chineseNumber(value) {
  return CHINESE_NUMBERS[value] ?? String(value);
}

/**
 * MenuScene
 * ------------------------------------------------------------------
 * 卷首主菜单：氛围背景 + 标题 + 古镜主视觉 + 玩法说明。
 * 支持在卷首切换已解锁回目；未解锁回目显示「未启」并禁用，选择后由 main.js 进入对应关卡。
 */
export class MenuScene {
  constructor({
    container,
    audio = null,
    levels = [],
    progress = null,
    initialLevelId = null,
    onStart = null,
  }) {
    this.container = container;
    this.audio = audio;
    this.levels = levels;
    this.progress = progress;
    this.onStart = onStart;
    this.level =
      this.levels.find(
        (item) => item.id === initialLevelId && this.isLevelUnlocked(item.id),
      ) ??
      this.levels.find((item) => this.isLevelUnlocked(item.id)) ??
      this.levels[0];

    this.isGuideOpen = false;
    this.isStarting = false;
    this.guideHideTimer = 0;
    this.guidePreviousFocus = null;

    this.root = document.createElement('main');
    this.root.className = 'menu-frame game-frame';
    this.root.dataset.level = this.level.id;
    this.root.setAttribute('aria-label', '古镜记：照妖录 · 卷首');
    this.root.innerHTML = this.template();
    this.container.replaceChildren(this.root);

    this.bgEl = this.root.querySelector('[data-menu-bg]');
    this.demoTagEl = this.root.querySelector('[data-menu-demo]');
    this.chapterTabsEl = this.root.querySelector('[data-menu-chapters]');
    this.startBtn = this.root.querySelector('[data-action="start"]');
    this.startKickerEl = this.startBtn.querySelector('[data-menu-start-kicker]');
    this.startLabelEl = this.startBtn.querySelector('[data-menu-start-label]');
    this.footEl = this.root.querySelector('[data-menu-foot]');
    this.guide = this.root.querySelector('.guide');
    this.guidePanel = this.root.querySelector('.guide__panel');
    this.guideBtn = this.root.querySelector('[data-action="guide"]');
    this.soundBtn = this.root.querySelector('[data-action="sound"]');
    this.menuChromeEls = [...this.root.querySelectorAll('.menu__top, .menu__content, .menu__footer')];

    this.volumeDialog = new VolumeDialog({
      frame: this.root,
      audio: this.audio,
      onChange: () => this.syncSoundButton(),
      onVisibilityChange: () => this.syncMenuChromeLock(),
    });

    this.handleKeydown = (event) => this.onKeydown(event);
    this.bind();
    this.syncSoundButton();
    this.syncLevelView();
  }

  isLevelUnlocked(levelId) {
    return this.progress ? this.progress.isUnlocked(levelId) : true;
  }

  chapterTabsTemplate() {
    return this.levels
      .map((level) => {
        const unlocked = this.isLevelUnlocked(level.id);
        const active = unlocked && level.id === this.level.id;
        const tag = unlocked
          ? level.menu?.tag
            ? `<em>${escapeHtml(level.menu.tag)}</em>`
            : ''
          : '<em class="menu__chapter-lock">未启</em>';
        return `
          <button
            class="menu__chapter-tab${active ? ' is-active' : ''}${unlocked ? '' : ' is-locked'}"
            type="button"
            data-level-id="${escapeHtml(level.id)}"
            aria-pressed="${active}"
            ${unlocked ? '' : 'disabled'}
            ${unlocked ? '' : 'title="尚未解锁：通关上一回后开启"'}
          >
            <span class="menu__chapter-no">${escapeHtml(level.chapter)}</span>
            <span class="menu__chapter-name">${escapeHtml(level.title)}</span>
            ${tag}
          </button>`;
      })
      .join('');
  }

  template() {
    const level = this.level;
    const background = assetUrl(level.images.background);
    const mirror = assetUrl(level.images.mirror);
    const mirrorAwake = assetUrl(level.images.mirrorAwake);
    const menu = level.menu ?? {};
    const unlockedLevels = this.levels.filter((item) => this.isLevelUnlocked(item.id));
    const allUnlocked = unlockedLevels.length === this.levels.length;
    const notice = allUnlocked
      ? `全${chineseNumber(this.levels.length)}回已解锁`
      : `已解锁 ${unlockedLevels.map((item) => item.chapter).join('、')} · 尚余 ${
          this.levels.length - unlockedLevels.length
        } 回`;

    return `
      <img class="menu__bg" data-menu-bg src="${background}" alt="" aria-hidden="true" draggable="false" />
      <div class="menu__veil" aria-hidden="true"></div>
      <div class="menu__grain" aria-hidden="true"></div>

      <header class="menu__top">
        <div class="menu__brand">
          <span class="menu__brand-seal" aria-hidden="true">镜</span>
          <span class="menu__brand-name">古镜记 · 照妖录</span>
        </div>
        <div class="menu__top-actions">
          <span class="menu__demo-tag" data-menu-demo>${escapeHtml(level.chapter)} Demo</span>
          <button class="chip-btn chip-btn--sound" type="button" data-action="sound" aria-haspopup="dialog" aria-label="调节背景音乐与音效音量">
            <span class="chip-btn__mark" data-sound-mark>音</span>
            <span class="chip-btn__label" data-sound-label>音量</span>
          </button>
        </div>
      </header>

      <section class="menu__content" aria-labelledby="menu-title">
        <p class="menu__eyebrow"><span>水墨志怪</span><i></i><span>照见真形</span></p>

        <div class="menu__title-wrap">
          <h1 class="menu__title" id="menu-title">
            <span class="menu__title-main">古镜记</span>
            <span class="menu__title-sub">照妖录</span>
          </h1>
        </div>

        <p class="menu__lead">
          大业十三年，王勣携古镜游历四方。<br />
          途中所遇，非尽是人间客。
        </p>

        <div class="menu__chapter-tabs" role="group" aria-label="选择回目" data-menu-chapters>
          ${this.chapterTabsTemplate()}
        </div>

        <div class="menu__actions">
          <button class="menu__start" type="button" data-action="start">
            <span class="menu__start-kicker" data-menu-start-kicker>${escapeHtml(menu.startKicker ?? '入内')}</span>
            <strong data-menu-start-label>${escapeHtml(menu.startLabel ?? level.intro.action)}</strong>
            <i aria-hidden="true">→</i>
          </button>
          <button class="menu__guide-btn" type="button" data-action="guide">
            <span>玩法</span>
          </button>
        </div>

        <p class="menu__notice">${escapeHtml(notice)}</p>
      </section>

      <div class="menu__mirror" aria-hidden="true">
        <div class="menu__mirror-aura"></div>
        <div class="menu__mirror-ring"></div>
        <img class="menu__mirror-img menu__mirror-img--normal" src="${mirror}" alt="" draggable="false" />
        <img class="menu__mirror-img menu__mirror-img--awake" src="${mirrorAwake}" alt="" draggable="false" />
        <div class="menu__mirror-caption">
          <span>古镜</span><i></i><span>可照万物真形</span>
        </div>
      </div>

      <footer class="menu__footer">
        <span>操作 · 点击调查 / 拨镜照见 / 推镜定论</span>
        <span data-menu-foot>${escapeHtml(level.title)} · Demo ${DEMO_VERSION}</span>
      </footer>

      <div class="guide" hidden>
        <div class="guide__scrim" data-guide-close aria-hidden="true"></div>
        <section class="guide__panel" role="dialog" aria-modal="true" aria-labelledby="guide-title" tabindex="-1">
          <div class="guide__grain" aria-hidden="true"></div>
          <button class="guide__close" type="button" data-guide-close aria-label="合上玩法说明">
            <span>合卷</span><i aria-hidden="true">×</i>
          </button>
          <p class="guide__kicker">照妖须知</p>
          <h2 id="guide-title">如何照见真形</h2>

          <div class="guide__steps">
            <div class="guide__step">
              <span class="guide__num" aria-hidden="true">壹</span>
              <div>
                <h3>循迹</h3>
                <p>点击场景中的可疑之处，听取反馈。右上角「寻迹」可标出所有调查点。</p>
              </div>
            </div>
            <div class="guide__step">
              <span class="guide__num" aria-hidden="true">贰</span>
              <div>
                <h3>拨镜</h3>
                <p>点击古镜切入镜中视角，再点一次收镜。镜中会显现肉眼看不见的线索。</p>
              </div>
            </div>
            <div class="guide__step">
              <span class="guide__num" aria-hidden="true">叁</span>
              <div>
                <h3>定论</h3>
                <p>收齐肉眼与镜中的关键线索，在古镜中为来客或精怪定下真形。</p>
              </div>
            </div>
          </div>

          <p class="guide__unlock">每通关一回，下一回自动解锁；卷末可直接进入下一关。</p>

          <div class="guide__keys" aria-label="操作方式">
            <span>鼠标点击</span>
            <span>Tab / Enter</span>
            <span>M 拨镜</span>
            <span>L 线索册</span>
            <span>Esc 合卷</span>
            <span>归卷 · 暂别此回</span>
            <span>音量 · 调音</span>
          </div>

          <button class="guide__ok" type="button" data-guide-close>知道了</button>
        </section>
      </div>
    `;
  }

  bind() {
    this.root.querySelectorAll('[data-guide-close]').forEach((element) => {
      element.addEventListener('click', () => this.closeGuide());
    });
    this.chapterTabsEl.addEventListener('click', (event) => {
      const button = event.target instanceof Element ? event.target.closest('[data-level-id]') : null;
      if (button) this.selectLevel(button.dataset.levelId);
    });
    this.guideBtn.addEventListener('click', () => this.openGuide());
    this.startBtn.addEventListener('click', () => this.startGame());
    this.soundBtn.addEventListener('click', () => this.openVolume());
    document.addEventListener('keydown', this.handleKeydown);
  }

  syncLevelView() {
    const level = this.level;
    const menu = level.menu ?? {};
    this.root.dataset.level = level.id;
    if (this.bgEl) this.bgEl.src = assetUrl(level.images.background);
    if (this.startKickerEl) this.startKickerEl.textContent = menu.startKicker ?? '入内';
    if (this.startLabelEl) this.startLabelEl.textContent = menu.startLabel ?? level.intro.action;
    if (this.demoTagEl) this.demoTagEl.textContent = `${level.chapter} Demo`;
    if (this.footEl) this.footEl.textContent = `${level.title} · Demo ${DEMO_VERSION}`;
    this.chapterTabsEl.querySelectorAll('[data-level-id]').forEach((button) => {
      const active = button.dataset.levelId === level.id;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }

  selectLevel(levelId) {
    if (this.isGuideOpen || this.volumeDialog?.isOpen || this.isStarting) return;
    const next = this.levels.find((level) => level.id === levelId);
    if (!next || next.id === this.level.id) return;
    if (!this.isLevelUnlocked(next.id)) {
      this.audio?.deny?.();
      return;
    }
    this.level = next;
    this.syncLevelView();
    this.audio?.ensure();
    this.audio?.startMusic();
    this.audio?.click();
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

  syncMenuChromeLock() {
    const locked = this.isGuideOpen || Boolean(this.volumeDialog?.isOpen);
    this.menuChromeEls.forEach((element) => {
      element.inert = locked;
    });
  }

  openVolume() {
    if (!this.audio || this.volumeDialog.isOpen) return;
    this.volumeDialog.open({ fallbackFocus: this.soundBtn });
  }

  startGame() {
    if (this.isStarting || !this.isLevelUnlocked(this.level.id)) return;
    this.isStarting = true;
    this.audio?.ensure();
    this.audio?.startMusic();
    this.audio?.click();
    this.onStart?.(this.level);
  }

  openGuide() {
    if (this.isGuideOpen) return;
    this.audio?.ensure();
    this.audio?.startMusic();
    this.audio?.click();
    window.clearTimeout(this.guideHideTimer);
    this.guidePreviousFocus = document.activeElement;
    this.isGuideOpen = true;
    this.syncMenuChromeLock();
    this.guide.hidden = false;
    requestAnimationFrame(() => {
      if (this.isGuideOpen) {
        this.guide.classList.add('is-open');
        this.guidePanel.focus({ preventScroll: true });
      }
    });
  }

  closeGuide() {
    if (!this.isGuideOpen) return;
    this.isGuideOpen = false;
    this.guide.classList.remove('is-open');
    window.clearTimeout(this.guideHideTimer);
    this.guideHideTimer = window.setTimeout(() => {
      if (!this.isGuideOpen) this.guide.hidden = true;
      this.syncMenuChromeLock();
      if (this.guidePreviousFocus?.isConnected) {
        this.guidePreviousFocus.focus({ preventScroll: true });
      }
    }, 320);
  }

  onKeydown(event) {
    if (this.volumeDialog.isOpen && event.key === 'Escape') {
      event.preventDefault();
      this.audio?.click();
      this.volumeDialog.close();
      return;
    }
    if (this.isGuideOpen && event.key === 'Escape') {
      event.preventDefault();
      this.closeGuide();
    }
  }

  destroy() {
    window.clearTimeout(this.guideHideTimer);
    document.removeEventListener('keydown', this.handleKeydown);
    this.volumeDialog.destroy();
    this.root.remove();
  }
}

export default MenuScene;
