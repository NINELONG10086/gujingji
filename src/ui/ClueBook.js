import { escapeHtml } from '../utils/html.js';

const CATEGORY_LABEL = {
  normal: '肉眼所见',
  mirror: '镜中所见',
};

const TAB_CONFIG = [
  { id: 'all', label: '全部' },
  { id: 'normal', label: '肉眼' },
  { id: 'mirror', label: '镜中' },
];

/**
 * ClueBook
 * ------------------------------------------------------------------
 * 纸页式线索册抽屉：
 * - 按类别查看已发现线索；
 * - 未发现线索只显示「墨迹未显」，不提前泄露标题与描述；
 * - 底部实时显示 puzzle.required 中关键线索的收集进度（按肉眼 / 镜中分组）；
 * - 集齐后「推镜定论」按钮方可使用，回调 onDeduce 打开推理面板。
 */
export class ClueBook {
  constructor({ frame, level, clueSystem, onDeduce = null, onVisibilityChange = null }) {
    this.frame = frame;
    this.level = level;
    this.clues = clueSystem;
    this.onDeduce = onDeduce;
    this.onVisibilityChange = onVisibilityChange;
    this.isOpen = false;
    this.activeTab = 'all';
    this.hideTimer = 0;
    this.previousFocus = null;

    this.root = document.createElement('div');
    this.root.className = 'cluebook';
    this.root.hidden = true;
    this.root.innerHTML = this.template();
    this.frame.appendChild(this.root);

    this.scrollEl = this.root.querySelector('.cluebook__scroll');
    this.tallyEl = this.root.querySelector('[data-tally]');
    this.totalEl = this.root.querySelector('[data-total]');
    this.meterEl = this.root.querySelector('[data-meter]');
    this.readyEl = this.root.querySelector('[data-ready]');
    this.listEl = this.root.querySelector('[data-list]');
    this.needEl = this.root.querySelector('[data-need]');
    this.deduceBtn = this.root.querySelector('[data-deduce]');
    this.tabButtons = [...this.root.querySelectorAll('[data-tab]')];
    this.checkEls = {
      normal: this.root.querySelector('[data-check="normal"]'),
      mirror: this.root.querySelector('[data-check="mirror"]'),
    };

    this.bind();
    this.unsubscribe = this.clues.subscribe(() => this.refresh());
    this.refresh();
  }

  template() {
    const title = escapeHtml(this.level.title);
    const tabs = TAB_CONFIG.map((tab) => {
      const active = tab.id === 'all';
      return `
        <button
          class="cluebook__tab${active ? ' is-active' : ''}"
          type="button"
          role="tab"
          data-tab="${tab.id}"
          aria-selected="${active}"
        >
          ${tab.label}<small data-tab-count="${tab.id}">0/0</small>
        </button>`;
    }).join('');

    return `
      <div class="cluebook__scrim" data-book-close aria-hidden="true"></div>
      <aside
        class="cluebook__scroll"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cluebook-title"
        tabindex="-1"
      >
        <div class="cluebook__grain" aria-hidden="true"></div>
        <header class="cluebook__header">
          <div class="cluebook__kicker">
            <span>${escapeHtml(this.level.chapter)} · ${title}</span><i></i><span>调查录</span>
          </div>
          <h2 id="cluebook-title">线索册</h2>
          <p class="cluebook__sub">凡肉眼所见、镜中所照，皆录于此。</p>
          <button class="cluebook__close" type="button" data-book-close aria-label="合上线索册">
            <span>合卷</span><i aria-hidden="true">×</i>
          </button>
        </header>

        <section class="cluebook__summary" aria-label="线索收集进度">
          <div class="cluebook__tally">
            <strong data-tally>0</strong><span>/ <span data-total>0</span> 已得</span>
          </div>
          <div class="cluebook__meter" aria-hidden="true"><span data-meter></span></div>
          <div class="cluebook__ready" data-ready hidden>线索已齐 · 可推镜定论</div>
        </section>

        <div class="cluebook__tabs" role="tablist" aria-label="线索分类">
          ${tabs}
        </div>

        <div class="cluebook__list" data-list role="tabpanel"></div>

        <footer class="cluebook__footer">
          <div class="cluebook__checks">
            <div class="cluebook__check">
              <span>关键 · 肉眼</span><b data-check="normal">0/0</b>
            </div>
            <div class="cluebook__check">
              <span>关键 · 镜中</span><b data-check="mirror">0/0</b>
            </div>
          </div>
          <p class="cluebook__need" data-need></p>
          <button class="deduce-cta" type="button" data-deduce disabled>
            <span>推镜定论</span><i aria-hidden="true">→</i>
          </button>
        </footer>
      </aside>
    `;
  }

  bind() {
    this.root.querySelectorAll('[data-book-close]').forEach((element) => {
      element.addEventListener('click', () => this.close());
    });

    this.tabButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const nextTab = button.dataset.tab;
        if (nextTab === this.activeTab) return;
        this.activeTab = nextTab;
        this.listEl.scrollTop = 0;
        this.refresh();
      });
    });

    this.deduceBtn.addEventListener('click', () => {
      if (this.deduceBtn.disabled) return;
      this.close({ immediate: true, restoreFocus: false });
      this.onDeduce?.();
    });
  }

  getRequiredGroups() {
    const required = this.level.puzzle.required;
    const definitions = this.clues.getAll();
    const normal = required.filter((id) => this.clues.get(id)?.category === 'normal');
    const mirror = required.filter((id) => this.clues.get(id)?.category === 'mirror');
    return { normal, mirror, all: required };
  }

  refresh() {
    const total = this.clues.total();
    const found = this.clues.count();
    const groups = this.getRequiredGroups();

    this.totalEl.textContent = String(total);
    this.tallyEl.textContent = String(found);
    this.meterEl.style.width = `${total ? (found / total) * 100 : 0}%`;

    for (const tab of TAB_CONFIG) {
      const countEl = this.root.querySelector(`[data-tab-count="${tab.id}"]`);
      if (!countEl) continue;
      if (tab.id === 'all') {
        countEl.textContent = `${found}/${total}`;
      } else {
        countEl.textContent = `${this.clues.foundByCategory(tab.id)}/${this.clues.countByCategory(tab.id)}`;
      }
    }

    this.tabButtons.forEach((button) => {
      const active = button.dataset.tab === this.activeTab;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-selected', String(active));
    });

    const normalFound = groups.normal.filter((id) => this.clues.has(id)).length;
    const mirrorFound = groups.mirror.filter((id) => this.clues.has(id)).length;
    this.checkEls.normal.textContent = `${normalFound}/${groups.normal.length}`;
    this.checkEls.mirror.textContent = `${mirrorFound}/${groups.mirror.length}`;
    this.checkEls.normal.parentElement.classList.toggle('is-done', normalFound === groups.normal.length);
    this.checkEls.mirror.parentElement.classList.toggle('is-done', mirrorFound === groups.mirror.length);

    const missingNormal = groups.normal.length - normalFound;
    const missingMirror = groups.mirror.length - mirrorFound;
    const missing = missingNormal + missingMirror;
    const ready = missing === 0;

    this.readyEl.hidden = !ready;
    this.deduceBtn.disabled = !ready;
    this.deduceBtn.classList.toggle('is-ready', ready);
    this.deduceBtn.setAttribute('aria-disabled', String(!ready));

    if (ready) {
      this.needEl.textContent = '关键线索已齐。古镜已可定论。';
      this.needEl.classList.add('is-ready');
    } else {
      const parts = [];
      if (missingNormal > 0) parts.push(`关键肉眼线索 ${missingNormal} 条`);
      if (missingMirror > 0) parts.push(`关键镜中线索 ${missingMirror} 条`);
      this.needEl.textContent = `尚缺：${parts.join(' · ')}`;
      this.needEl.classList.remove('is-ready');
    }

    this.renderList();
  }

  renderList() {
    const definitions = this.clues
      .getAll()
      .filter((clue) => this.activeTab === 'all' || clue.category === this.activeTab);

    this.listEl.innerHTML = definitions
      .map((clue) => {
        const found = this.clues.has(clue.id);
        const categoryLabel = CATEGORY_LABEL[clue.category] ?? '线索';
        if (!found) {
          return `
            <article class="clue-card clue-card--locked" aria-label="尚未发现的线索">
              <div class="clue-card__top">
                <span class="clue-card__no">${escapeHtml(clue.id)}</span>
                <span class="clue-card__type">${categoryLabel}</span>
              </div>
              <div class="clue-card__veil"><span>墨迹未显</span></div>
            </article>`;
        }

        return `
          <article class="clue-card clue-card--${clue.category}" data-clue-id="${escapeHtml(clue.id)}">
            <div class="clue-card__top">
              <span class="clue-card__no">${escapeHtml(clue.id)}</span>
              <span class="clue-card__type">${categoryLabel}</span>
              ${clue.essential ? '<span class="clue-card__key">关键</span>' : '<span class="clue-card__side">旁证</span>'}
            </div>
            <h3>${escapeHtml(clue.title)}</h3>
            <p>${escapeHtml(clue.description)}</p>
            <footer><span>得自 · ${escapeHtml(clue.source)}</span></footer>
          </article>`;
      })
      .join('');
  }

  open({ fallbackFocus = null } = {}) {
    if (this.isOpen) return;
    window.clearTimeout(this.hideTimer);
    const active = document.activeElement;
    const activeUsable =
      active instanceof HTMLElement &&
      active !== document.body &&
      active.isConnected &&
      !active.closest('[hidden], [inert]');
    this.previousFocus = activeUsable ? active : fallbackFocus;
    this.isOpen = true;
    this.onVisibilityChange?.(true);
    this.refresh();
    this.root.hidden = false;
    requestAnimationFrame(() => {
      if (this.isOpen) {
        this.root.classList.add('is-open');
      }
    });
    window.setTimeout(() => {
      if (this.isOpen) this.scrollEl.focus({ preventScroll: true });
    }, 260);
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
      this.hideTimer = window.setTimeout(finish, 380);
    }
  }

  destroy() {
    window.clearTimeout(this.hideTimer);
    this.unsubscribe?.();
    this.root.remove();
  }
}

export default ClueBook;
