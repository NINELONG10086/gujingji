import { assetUrl } from '../../utils/assets.js';
import { escapeHtml } from '../../utils/html.js';

/**
 * 山公「照异」：在镜中没有完全破裂的人形上找出四处猿相破绽。
 */
export function mountSpotGame({
  container,
  definition,
  audio = null,
  setFeedback,
  setProgress,
  onSolved,
}) {
  const targets = definition.targets ?? [];
  const found = new Set();
  let wrongCount = 0;
  let resolved = false;

  container.innerHTML = `
    <div class="capture-spot">
      <div class="capture-spot__figure">
        <img
          class="capture-spot__image"
          src="${escapeHtml(assetUrl(definition.image))}"
          alt="镜中尚未完全破形的山公"
          draggable="false"
        />
        <div class="capture-spot__targets">
          ${targets
            .map(
              (target) => `
                <button
                  class="capture-spot__target"
                  type="button"
                  data-spot-target="${escapeHtml(target.id)}"
                  aria-label="查看这处破绽"
                  style="left:${target.x}%;top:${target.y}%;width:${target.w}%;height:${target.h}%"
                >
                  <span class="capture-spot__mark" aria-hidden="true"></span>
                  <span class="capture-spot__label">${escapeHtml(target.label)}</span>
                </button>`,
            )
            .join('')}
        </div>
      </div>
      <div class="capture-spot__legend" aria-hidden="true">
        ${targets
          .map((target) => `<span>${escapeHtml(target.label)}</span>`)
          .join('<i></i>')}
      </div>
    </div>
  `;

  const figureEl = container.querySelector('.capture-spot');
  const targetButtons = [...container.querySelectorAll('[data-spot-target]')];

  setProgress(definition.initialProgress ?? `破绽 0 / ${targets.length}`);

  targetButtons.forEach((button) => {
    button.addEventListener('click', () => {
      if (resolved) return;
      const target = targets.find((item) => item.id === button.dataset.spotTarget);
      if (!target || found.has(target.id)) return;

      found.add(target.id);
      button.classList.add('is-found');
      button.disabled = true;
      button.setAttribute('aria-label', `已照见破绽：${target.label}`);
      audio?.select();
      setProgress(`破绽 ${found.size} / ${targets.length}`);
      setFeedback(`照见破绽：${target.label}。`, 'neutral');

      if (found.size === targets.length) {
        resolved = true;
        targetButtons.forEach((item) => {
          item.disabled = true;
        });
        setFeedback(definition.successMessage, 'success');
        onSolved?.();
      }
    });
  });

  /* 点在破绽之外的地方不算犯错，只给一次轻轻的反馈；连续落空后提示剩余位置。 */
  figureEl.addEventListener('click', (event) => {
    if (resolved) return;
    if (event.target instanceof Element && event.target.closest('[data-spot-target]')) return;
    wrongCount += 1;
    audio?.deny();
    const messages = definition.wrongFeedback ?? ['镜光落空。'];
    setFeedback(messages[(wrongCount - 1) % messages.length], 'error');
    if (wrongCount >= 2) {
      targetButtons
        .filter((button) => !button.classList.contains('is-found'))
        .forEach((button) => button.classList.add('is-hinting'));
    }
  });

  return {
    destroy() {
      resolved = true;
    },
  };
}
