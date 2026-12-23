import { assetUrl } from '../../utils/assets.js';
import { escapeHtml } from '../../utils/html.js';

/**
 * 鼠狼「倒茶」：8 / 5 / 3 三只茶器，每次倒到源器空或目标器满，
 * 在中盏里量出四份茶。
 */
export function mountMeasureGame({
  container,
  definition,
  audio = null,
  setFeedback,
  setProgress,
  onSolved,
}) {
  const vessels = definition.vessels ?? [];
  const capacities = vessels.map((vessel) => Number(vessel.capacity) || 0);
  const targetIndex = Math.max(
    0,
    vessels.findIndex((vessel) => vessel.id === definition.targetVessel),
  );
  const targetAmount = Number(definition.targetAmount ?? 4);
  const initialAmounts = Array.isArray(definition.initialAmounts)
    ? definition.initialAmounts
    : vessels.map((_, index) => (index === 0 ? capacities[index] : 0));

  let amounts = vessels.map((_, index) =>
    Math.max(0, Math.min(capacities[index], Number(initialAmounts[index] ?? 0))),
  );
  let selectedIndex = null;
  let pourCount = 0;
  let resolved = false;

  const labelAt = (index) => vessels[index]?.label ?? '茶器';
  const isTarget = (index) => index === targetIndex;

  function vesselMarkup(vessel, index) {
    const size = escapeHtml(vessel.size ?? 'medium');
    const targetMark = isTarget(index)
      ? `<span
           class="capture-measure__target"
           style="bottom:${((targetAmount / vessel.capacity) * 100).toFixed(2)}%"
           aria-hidden="true"
         ><em>${targetAmount}</em></span>`
      : '';
    return `
      <button
        class="capture-measure__vessel capture-measure__vessel--${size}"
        type="button"
        data-measure-vessel="${escapeHtml(vessel.id)}"
        aria-label="${escapeHtml(vessel.label)}"
      >
        <span class="capture-measure__label">${escapeHtml(vessel.label)}</span>
        <span class="capture-measure__body">
          <span class="capture-measure__fill" data-measure-fill></span>
          ${targetMark}
        </span>
        <span class="capture-measure__amount" data-measure-amount></span>
      </button>
    `;
  }

  container.innerHTML = `
    <div class="capture-measure">
      <div class="capture-measure__scene">
        <div class="capture-measure__row">
          ${vessels.map(vesselMarkup).join('')}
        </div>
        <div class="capture-measure__wall" aria-hidden="true">
          <span class="capture-measure__hole"></span>
          <img
            class="capture-measure__reward"
            src="${escapeHtml(assetUrl(definition.reward ?? 'assets/objects/spirit-weasel.png'))}"
            alt=""
            draggable="false"
          />
        </div>
        <button class="capture-measure__reset" type="button" data-measure-reset>
          ${escapeHtml(definition.resetLabel ?? '倒掉重来')}
        </button>
      </div>
    </div>
  `;

  const root = container.querySelector('.capture-measure');
  const resetBtn = container.querySelector('[data-measure-reset]');
  const vesselEls = new Map(
    [...container.querySelectorAll('[data-measure-vessel]')].map((button) => [
      button.dataset.measureVessel,
      button,
    ]),
  );

  function syncVessels() {
    vessels.forEach((vessel, index) => {
      const button = vesselEls.get(vessel.id);
      if (!button) return;
      const fill = button.querySelector('[data-measure-fill]');
      const amountEl = button.querySelector('[data-measure-amount]');
      const ratio = capacities[index] > 0 ? amounts[index] / capacities[index] : 0;
      if (fill) fill.style.height = `${Math.max(0, Math.min(1, ratio)) * 100}%`;
      if (amountEl) amountEl.textContent = `${amounts[index]} / ${capacities[index]}`;
      button.classList.toggle('is-selected', selectedIndex === index);
      button.setAttribute(
        'aria-label',
        `${vessel.label}，容量 ${capacities[index]} 份，当前 ${amounts[index]} 份`,
      );
    });
  }

  function syncProgress() {
    setProgress(`${labelAt(targetIndex)} ${amounts[targetIndex]} / ${targetAmount}`);
  }

  function syncAll() {
    syncVessels();
    syncProgress();
  }

  function finish() {
    resolved = true;
    selectedIndex = null;
    root.classList.add('is-resolved');
    syncVessels();
    vesselEls.forEach((button) => {
      button.disabled = true;
    });
    resetBtn.disabled = true;
    setProgress(`${labelAt(targetIndex)} ${targetAmount} / ${targetAmount}`);
    setFeedback(definition.successMessage ?? '四份茶刚刚好。', 'success');
    audio?.select();
    onSolved?.();
  }

  function chooseVessel(index) {
    if (resolved) return;

    if (selectedIndex === null) {
      if (amounts[index] <= 0) {
        setFeedback(`${labelAt(index)}是空的，先取一只有茶的。`, 'error');
        audio?.deny();
        return;
      }
      selectedIndex = index;
      syncVessels();
      audio?.select();
      setFeedback(`已取${labelAt(index)}。再点一只茶器倒过去。`, 'neutral');
      return;
    }

    if (selectedIndex === index) {
      selectedIndex = null;
      syncVessels();
      audio?.click();
      setFeedback('已取消这一倒。', 'neutral');
      return;
    }

    const source = selectedIndex;
    const target = index;
    if (amounts[target] >= capacities[target]) {
      setFeedback(`${labelAt(target)}已经满了，换一只茶器。`, 'error');
      audio?.deny();
      return;
    }
    if (amounts[source] <= 0) {
      selectedIndex = null;
      syncVessels();
      setFeedback(`${labelAt(source)}是空的，这一倒没有落茶。`, 'error');
      audio?.deny();
      return;
    }

    const poured = Math.min(amounts[source], capacities[target] - amounts[target]);
    amounts[source] -= poured;
    amounts[target] += poured;
    selectedIndex = null;
    pourCount += 1;
    syncAll();
    audio?.select();
    setFeedback(`从${labelAt(source)}倒入${labelAt(target)}，${poured} 份。`, 'neutral');

    if (amounts[targetIndex] === targetAmount) {
      finish();
    }
  }

  vesselEls.forEach((button, id) => {
    const index = vessels.findIndex((vessel) => vessel.id === id);
    button.addEventListener('click', () => chooseVessel(index));
  });

  resetBtn.addEventListener('click', () => {
    if (resolved) return;
    amounts = vessels.map((_, index) =>
      Math.max(0, Math.min(capacities[index], Number(initialAmounts[index] ?? 0))),
    );
    selectedIndex = null;
    pourCount = 0;
    syncAll();
    audio?.click();
    setFeedback('茶器已清空，重新量。', 'neutral');
  });

  syncAll();
  setFeedback('', 'neutral');

  return {
    destroy() {
      resolved = true;
    },
  };
}
