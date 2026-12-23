import { assetUrl } from '../../utils/assets.js';
import { escapeHtml } from '../../utils/html.js';

function swap(list, firstIndex, secondIndex) {
  [list[firstIndex], list[secondIndex]] = [list[secondIndex], list[firstIndex]];
}

function shuffledOrder(cards, correctOrder) {
  let order = cards.map((card) => card.id);
  for (let attempt = 0; attempt < 12; attempt += 1) {
    for (let i = order.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      swap(order, i, j);
    }
    if (order.join('|') !== correctOrder.join('|')) return order;
  }
  swap(order, 0, Math.min(1, order.length - 1));
  return order;
}

function tailMarkup(card) {
  return `
    <span class="capture-order__media capture-order__media--tail" aria-hidden="true">
      <svg viewBox="0 0 120 80" preserveAspectRatio="none">
        <path d="${escapeHtml(card.svgPath)}" />
        ${card.lampAsh ? '<circle class="capture-order__ash" cx="113" cy="44" r="4.5" />' : ''}
      </svg>
    </span>
  `;
}

function imageMarkup(card) {
  return `
    <span class="capture-order__media${card.accent ? ' has-accent' : ''}">
      <img
        class="capture-order__image"
        src="${escapeHtml(assetUrl(card.image))}"
        alt=""
        draggable="false"
      />
      ${
        card.accent
          ? `<img
              class="capture-order__accent${card.accentClass ? ` ${escapeHtml(card.accentClass)}` : ''}"
              src="${escapeHtml(assetUrl(card.accent))}"
              alt=""
              draggable="false"
            />`
          : ''
      }
    </span>
  `;
}

/**
 * 排序类小关卡：老狸「旧梦归位」、守宫「接尾」、紫珍「归梦」。
 * 点第一张选中，点第二张交换；全部排好后用检查按钮落印。
 */
export function mountOrderGame({
  container,
  definition,
  audio = null,
  setFeedback,
  setProgress,
  onSolved,
}) {
  const cards = definition.cards ?? [];
  const cardById = new Map(cards.map((card) => [card.id, card]));
  const correctOrder = definition.correctOrder ?? cards.map((card) => card.id);
  const layout = definition.layout ?? 'portrait';
  const order = shuffledOrder(cards, correctOrder);

  let selectedId = null;
  let wrongCount = 0;
  let resolved = false;
  let checkCount = 0;

  const cardMarkup = (card) => {
    const isTail = layout === 'tail';
    const media = isTail ? tailMarkup(card) : imageMarkup(card);
    const caption = isTail
      ? ''
      : `
        <span class="capture-order__caption">
          <strong>${escapeHtml(card.label)}</strong>
          ${card.sub ? `<small>${escapeHtml(card.sub)}</small>` : ''}
        </span>`;

    return `
      <button
        class="capture-order__card capture-order__card--${escapeHtml(layout)}${card.tone ? ` capture-order__card--${escapeHtml(card.tone)}` : ''}"
        type="button"
        data-order-card="${escapeHtml(card.id)}"
        aria-pressed="false"
        aria-label="${escapeHtml(isTail ? '选择尾节' : card.label)}"
      >
        ${media}
        ${caption}
      </button>
    `;
  };

  container.innerHTML = `
    <div class="capture-order capture-order--${escapeHtml(layout)}">
      ${
        definition.bodyImage
          ? `<div class="capture-order__body" aria-hidden="true">
              <img src="${escapeHtml(assetUrl(definition.bodyImage))}" alt="" draggable="false" />
            </div>`
          : ''
      }
      <div class="capture-order__grid" data-order-grid>
        ${order.map((id) => cardMarkup(cardById.get(id))).join('')}
      </div>
      <div class="capture-order__footer">
        <p class="capture-order__tip">${escapeHtml(definition.orderTip ?? '点两张卡交换位置，排好后落印。')}</p>
        <button class="capture-order__check" type="button" data-order-check>
          ${escapeHtml(definition.submitLabel ?? '落印')}
        </button>
      </div>
    </div>
  `;

  const root = container.querySelector('.capture-order');
  const gridEl = container.querySelector('[data-order-grid]');
  const checkBtn = container.querySelector('[data-order-check]');
  const cardEls = new Map(
    [...gridEl.querySelectorAll('[data-order-card]')].map((element) => [
      element.dataset.orderCard,
      element,
    ]),
  );

  setProgress(definition.initialProgress ?? `${cards.length} 张`);
  setFeedback('', 'neutral');

  function syncSelection() {
    cardEls.forEach((element, id) => {
      const selected = id === selectedId;
      element.classList.toggle('is-selected', selected);
      element.setAttribute('aria-pressed', String(selected));
    });
  }

  function reorderDom() {
    order.forEach((id) => gridEl.appendChild(cardEls.get(id)));
  }

  function finish() {
    resolved = true;
    cardEls.forEach((element) => {
      element.disabled = true;
    });
    checkBtn.disabled = true;
    root.classList.add('is-resolved');
    setProgress('次序已定');
    setFeedback(definition.successMessage, 'success');
    onSolved?.();
  }

  gridEl.addEventListener('click', (event) => {
    if (resolved) return;
    const button = event.target instanceof Element
      ? event.target.closest('[data-order-card]')
      : null;
    if (!button) return;
    const cardId = button.dataset.orderCard;

    if (!selectedId) {
      selectedId = cardId;
      syncSelection();
      audio?.select();
      setFeedback('已选中一张卡，再点另一张交换位置。', 'neutral');
      return;
    }

    if (selectedId === cardId) {
      selectedId = null;
      syncSelection();
      audio?.click();
      setFeedback('已取消选中。', 'neutral');
      return;
    }

    const firstIndex = order.indexOf(selectedId);
    const secondIndex = order.indexOf(cardId);
    if (firstIndex < 0 || secondIndex < 0) return;
    swap(order, firstIndex, secondIndex);
    selectedId = null;
    reorderDom();
    syncSelection();
    audio?.select();
    setFeedback('两张卡已交换位置。', 'neutral');
  });

  checkBtn.addEventListener('click', () => {
    if (resolved) return;
    checkCount += 1;
    const correct = order.every((id, index) => id === correctOrder[index]);
    if (correct) {
      audio?.select();
      finish();
      return;
    }

    wrongCount += 1;
    audio?.deny();
    const messages = definition.wrongFeedback ?? ['次序还不对，再看一遍。'];
    setFeedback(messages[(wrongCount - 1) % messages.length], 'error');
    root.classList.remove('is-wrong');
    void root.offsetWidth;
    root.classList.add('is-wrong');
    if (checkCount >= 3) {
      setProgress('次序未定');
    }
  });

  return {
    destroy() {
      resolved = true;
    },
  };
}
