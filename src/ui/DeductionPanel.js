import { escapeHtml } from '../utils/html.js';

function shuffleOptions(options = []) {
  const shuffled = [...options];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

/** 复制舞台并分别打乱每个目标的选项。 */
function shuffleStage(stage) {
  return {
    ...stage,
    targets: (stage.targets ?? []).map((target) => ({
      ...target,
      options: shuffleOptions(target.options ?? []),
    })),
  };
}

/**
 * DeductionPanel
 * ------------------------------------------------------------------
 * 纸页式「推镜定论」面板，支持单层或两层推理，也支持单目标收窄版式：
 * - 第一层按 puzzle.targets / answer 选择；
 * - 若配置 puzzle.followUp，第一层落印后自动翻到第二层（再推一层）；
 * - 选错不会清空线索或锁死关卡，只给出提示并允许修改；
 * - 最后一层选对后播放朱砂落印，随后通过 onSolved 通知 LevelScene 进入结局。
 */
export class DeductionPanel {
  constructor({ frame, level, clueSystem, audio = null, onSolved = null, onVisibilityChange = null }) {
    this.frame = frame;
    this.level = level;
    this.clues = clueSystem;
    this.audio = audio;
    this.onSolved = onSolved;
    this.onVisibilityChange = onVisibilityChange;
    this.puzzle = level.puzzle;
    this.stages = [
      this.puzzle,
      ...(this.puzzle.followUp ? [this.puzzle.followUp] : []),
    ].map(shuffleStage);
    this.stageIndex = 0;

    this.isOpen = false;
    this.solved = false;
    this.transitioning = false;
    this.attempts = 0;
    this.stageAttempts = 0;
    this.selections = {};
    this.previousFocus = null;
    this.hideTimer = 0;
    this.solveTimer = 0;

    this.root = document.createElement('div');
    this.root.className = 'deduce';
    this.root.hidden = true;
    this.frame.appendChild(this.root);
    this.renderStage();
  }

  get stage() {
    return this.stages[this.stageIndex];
  }

  template(stage) {
    const targets = stage.targets
      .map((target) => {
        const options = target.options
          .map(
            (option) => `
              <button
                class="deduce-option"
                type="button"
                role="radio"
                aria-checked="false"
                data-target="${escapeHtml(target.id)}"
                data-option="${escapeHtml(option.id)}"
              >
                <span class="deduce-option__dot" aria-hidden="true"></span>
                <span class="deduce-option__text">
                  <strong>${escapeHtml(option.label)}</strong>
                  <small>${escapeHtml(option.sub)}</small>
                </span>
              </button>`,
          )
          .join('');

        return `
          <section class="deduce-target" data-target-group="${escapeHtml(target.id)}">
            <header class="deduce-target__head">
              <span class="deduce-target__seal" aria-hidden="true">${escapeHtml(target.seal)}</span>
              <div>
                <h3>${escapeHtml(target.name)}</h3>
                <p>${escapeHtml(target.epithet)}</p>
              </div>
            </header>
            <div class="deduce-target__options" role="radiogroup" aria-label="${escapeHtml(target.name)}的真形">
              ${options}
            </div>
          </section>`;
      })
      .join('');

    return `
      <div class="deduce__scrim" data-deduce-close aria-hidden="true"></div>
      <section
        class="deduce__panel${stage.targets.length === 1 ? ' deduce__panel--single' : ''}"
        role="dialog"
        aria-modal="true"
        aria-labelledby="deduce-title"
        tabindex="-1"
      >
        <div class="deduce__grain" aria-hidden="true"></div>
        <button class="deduce__close" type="button" data-deduce-close aria-label="暂合此卷">
          暂合此卷 <i aria-hidden="true">×</i>
        </button>

        <header class="deduce__header">
          <p class="deduce__kicker">
            <span>${escapeHtml(this.level.chapter)} · ${escapeHtml(this.level.title)}</span><i></i><span>${escapeHtml(stage.kicker)}</span>
          </p>
          <h2 id="deduce-title">${escapeHtml(stage.title)}</h2>
          <p class="deduce__lead">${escapeHtml(stage.lead)}</p>
        </header>

        <div class="deduce__evidence">
          <span class="deduce__evidence-label">${escapeHtml(stage.evidenceLabel ?? '关键线索')}</span>
          <div class="deduce__evidence-list" data-deduce-evidence></div>
        </div>

        <div class="deduce__targets${stage.targets.length === 1 ? ' deduce__targets--single' : ''}${stage.targets.length > 2 ? ' deduce__targets--many' : ''}">
          ${targets}
        </div>

        <footer class="deduce__footer">
          <p class="deduce__feedback" data-deduce-feedback role="status" aria-live="polite">
            ${escapeHtml(stage.initialFeedback ?? '请分别选定，再行落印。')}
          </p>
          <div class="deduce__actions">
            <button class="deduce__cancel" type="button" data-deduce-close>暂合此卷</button>
            <button class="deduce__submit" type="button" data-deduce-submit disabled>
              <span>${escapeHtml(stage.submitLabel)}</span><i aria-hidden="true">→</i>
            </button>
          </div>
        </footer>

        <div class="deduce__stamp" data-deduce-stamp aria-hidden="true">
          <span>${escapeHtml(stage.stamp)}</span>
        </div>
      </section>
    `;
  }

  cacheElements() {
    this.panel = this.root.querySelector('.deduce__panel');
    this.feedbackEl = this.root.querySelector('[data-deduce-feedback]');
    this.submitBtn = this.root.querySelector('[data-deduce-submit]');
    this.evidenceEl = this.root.querySelector('[data-deduce-evidence]');
    this.stampEl = this.root.querySelector('[data-deduce-stamp]');
  }

  renderStage({ focus = false } = {}) {
    this.root.innerHTML = this.template(this.stage);
    this.cacheElements();
    this.bind();
    this.refreshEvidence();
    this.syncOptions();
    this.syncSubmit();
    if (focus) this.panel.focus({ preventScroll: true });
  }

  bind() {
    this.root.querySelectorAll('[data-deduce-close]').forEach((element) => {
      element.addEventListener('click', () => this.close());
    });

    this.root.querySelectorAll('.deduce-option').forEach((button) => {
      button.addEventListener('click', () => {
        this.select(button.dataset.target, button.dataset.option);
      });
    });

    this.submitBtn.addEventListener('click', () => this.submit());
  }

  refreshEvidence() {
    const required = this.stage.evidence ?? this.puzzle.required;
    this.evidenceEl.innerHTML = required
      .map((id) => {
        const clue = this.clues.get(id);
        if (!clue) return '';
        return `<span class="deduce__evidence-chip deduce__evidence-chip--${clue.category}">${escapeHtml(clue.title)}</span>`;
      })
      .join('');
  }

  select(targetId, optionId) {
    if (this.solved || this.transitioning) return;
    const target = this.stage.targets.find((item) => item.id === targetId);
    if (!target) return;

    this.selections[targetId] = optionId;
    this.audio?.select();
    this.clearWrongState();
    this.feedbackEl.classList.remove('is-error', 'is-success');
    this.feedbackEl.textContent = '落印之前，仍可更改。';
    this.syncOptions();
    this.syncSubmit();
  }

  syncOptions() {
    const locked = this.solved || this.transitioning;
    this.root.querySelectorAll('.deduce-option').forEach((button) => {
      const selected = this.selections[button.dataset.target] === button.dataset.option;
      button.classList.toggle('is-selected', selected);
      button.setAttribute('aria-checked', String(selected));
      button.disabled = locked;
    });
  }

  syncSubmit() {
    const locked = this.solved || this.transitioning;
    const ready = this.stage.targets.every((target) => Boolean(this.selections[target.id]));
    this.submitBtn.disabled = !ready || locked;
    this.submitBtn.setAttribute('aria-disabled', String(!ready || locked));
    this.submitBtn.classList.toggle('is-ready', ready && !locked);
  }

  clearWrongState() {
    this.panel.classList.remove('is-wrong');
  }

  submit() {
    if (this.solved || this.transitioning) return;
    const stage = this.stage;
    const { targets, answer } = stage;
    if (!targets.every((target) => Boolean(this.selections[target.id]))) return;

    const isCorrect = targets.every(
      (target) => this.selections[target.id] === answer[target.id],
    );

    if (!isCorrect) {
      const wrong = stage.wrong ?? [];
      const message = wrong.length
        ? wrong[this.stageAttempts % wrong.length]
        : '再想想，镜中痕迹已有提示。';
      this.stageAttempts += 1;
      this.attempts += 1;
      this.audio?.wrong();
      this.feedbackEl.textContent = message;
      this.feedbackEl.classList.remove('is-success');
      this.feedbackEl.classList.add('is-error');
      this.panel.classList.remove('is-wrong');
      void this.panel.offsetWidth;
      this.panel.classList.add('is-wrong');
      return;
    }

    const isLastStage = this.stageIndex === this.stages.length - 1;
    this.solved = isLastStage;
    this.transitioning = !isLastStage;
    this.audio?.success();
    this.feedbackEl.textContent = stage.successMessage;
    this.feedbackEl.classList.remove('is-error');
    this.feedbackEl.classList.add('is-success');
    this.syncOptions();
    this.syncSubmit();
    this.submitBtn.querySelector('span').textContent = isLastStage ? '镜光已定' : '再照一层';
    this.root.querySelectorAll('.deduce__close, .deduce__cancel').forEach((button) => {
      button.disabled = true;
      button.setAttribute('aria-disabled', 'true');
    });
    this.panel.classList.remove('is-wrong');
    this.panel.classList.add('is-correct');
    this.stampEl.classList.add('is-showing');

    window.clearTimeout(this.solveTimer);
    this.solveTimer = window.setTimeout(() => {
      if (isLastStage) {
        this.onSolved?.({ attempts: this.attempts, stamps: this.stages.length });
        return;
      }

      this.stageIndex += 1;
      this.stageAttempts = 0;
      this.selections = {};
      this.transitioning = false;
      this.renderStage({ focus: true });
    }, 1550);
  }

  open({ fallbackFocus = null } = {}) {
    if (this.isOpen || this.solved) return false;
    if (!this.clues.hasAll(this.puzzle.required)) return false;

    window.clearTimeout(this.hideTimer);
    const active = document.activeElement;
    const activeUsable =
      active instanceof HTMLElement &&
      active !== document.body &&
      active.isConnected &&
      !active.closest('[hidden], [inert]');
    this.previousFocus = activeUsable ? active : fallbackFocus;
    this.refreshEvidence();
    this.isOpen = true;
    this.onVisibilityChange?.(true);
    this.root.hidden = false;
    requestAnimationFrame(() => {
      if (this.isOpen) {
        this.root.classList.add('is-open');
        this.panel.focus({ preventScroll: true });
      }
    });
    return true;
  }

  close({ immediate = false, restoreFocus = true, force = false } = {}) {
    if (!this.isOpen) return;
    if ((this.solved || this.transitioning) && !force) return;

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
    window.clearTimeout(this.solveTimer);
    this.root.remove();
  }
}

export default DeductionPanel;
