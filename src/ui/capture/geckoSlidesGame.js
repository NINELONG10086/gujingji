import { assetUrl } from '../../utils/assets.js';
import { escapeHtml } from '../../utils/html.js';

function swap(list, first, second) {
  [list[first], list[second]] = [list[second], list[first]];
}

/**
 * 守宫「拼影」：3×3 八数码滑块，把打散的守宫图块移回原形。
 * 只允许把空格上下左右的图块滑入空格。
 */
export function mountGeckoSlidesGame({
  container,
  definition,
  audio = null,
  setFeedback,
  setProgress,
  onSolved,
}) {
  const size = Number(definition.size) || 3;
  const total = size * size;
  const blankId = total - 1;
  const solved = Array.from({ length: total }, (_, index) => index);
  let tiles = solved.slice();
  let resolved = false;
  let moving = false;
  let activeAnimation = null;
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;

  function neighbors(position) {
    const row = Math.floor(position / size);
    const col = position % size;
    const result = [];
    if (row > 0) result.push(position - size);
    if (row < size - 1) result.push(position + size);
    if (col > 0) result.push(position - 1);
    if (col < size - 1) result.push(position + 1);
    return result;
  }

  function isSolved() {
    return tiles.every((tile, index) => tile === index);
  }

  function shuffleTiles() {
    const moves = Math.max(12, Number(definition.shuffleMoves) || 30);
    for (let attempt = 0; attempt < 20; attempt += 1) {
      tiles = solved.slice();
      let blankPosition = total - 1;
      let previousPosition = -1;
      for (let step = 0; step < moves; step += 1) {
        const options = neighbors(blankPosition).filter(
          (position) => position !== previousPosition,
        );
        const pool = options.length ? options : neighbors(blankPosition);
        const nextPosition = pool[Math.floor(Math.random() * pool.length)];
        swap(tiles, blankPosition, nextPosition);
        previousPosition = blankPosition;
        blankPosition = nextPosition;
      }
      if (!isSolved()) return;
    }

    const blankPosition = tiles.indexOf(blankId);
    const nextPosition = neighbors(blankPosition)[0];
    swap(tiles, blankPosition, nextPosition);
  }

  const image = assetUrl(definition.image ?? 'assets/capture/spirit-gecko-square.png');
  const reference = assetUrl(
    definition.referenceImage ?? definition.image ?? 'assets/capture/spirit-gecko-square.png',
  );

  container.innerHTML = `
    <div class="capture-gecko">
      <div class="capture-gecko__layout">
        <div class="capture-gecko__board-wrap">
          <div
            class="capture-gecko__board"
            data-gecko-board
            role="group"
            aria-label="三乘三守宫拼图"
          ></div>
          <img
            class="capture-gecko__complete"
            src="${escapeHtml(image)}"
            alt=""
            aria-hidden="true"
            draggable="false"
          />
        </div>
        <aside class="capture-gecko__side">
          <span class="capture-gecko__side-label">原影</span>
          <img
            class="capture-gecko__reference"
            src="${escapeHtml(reference)}"
            alt="守宫原影参考"
            draggable="false"
          />
          <p class="capture-gecko__note">只有空格旁的图块能滑动。</p>
        </aside>
      </div>
    </div>
  `;

  const root = container.querySelector('.capture-gecko');
  const boardEl = container.querySelector('[data-gecko-board]');
  boardEl.style.setProperty('--gecko-image', `url("${image}")`);

  function countCorrect() {
    return tiles.reduce(
      (count, tile, index) => count + (index !== blankId && tile === index ? 1 : 0),
      0,
    );
  }

  function renderBoard() {
    boardEl.innerHTML = tiles
      .map((tileId, position) => {
        if (tileId === blankId) {
          return '<div class="capture-gecko__blank" aria-hidden="true"></div>';
        }
        const pieceCol = tileId % size;
        const pieceRow = Math.floor(tileId / size);
        const x = (pieceCol / (size - 1)) * 100;
        const y = (pieceRow / (size - 1)) * 100;
        return `
          <button
            class="capture-gecko__tile"
            type="button"
            data-gecko-tile="${tileId}"
            data-gecko-pos="${position}"
            aria-label="守宫图块，点击滑动"
            style="background-position:${x.toFixed(2)}% ${y.toFixed(2)}%"
          ></button>
        `;
      })
      .join('');
    setProgress(`已归位 ${countCorrect()} / ${total - 1}`);
  }

  function finish() {
    resolved = true;
    moving = false;
    boardEl.classList.remove('is-moving');
    root.classList.add('is-resolved');
    boardEl.querySelectorAll('button').forEach((button) => {
      button.disabled = true;
    });
    setProgress('守宫归位');
    setFeedback(definition.successMessage ?? '守宫拼回原形。', 'success');
    audio?.select();
    onSolved?.();
  }

  function afterSlide() {
    moving = false;
    activeAnimation = null;
    boardEl.classList.remove('is-moving');
  }

  function animateTileSlide(oldRect, tileId, onDone) {
    const tile = boardEl.querySelector(`[data-gecko-tile="${tileId}"]`);
    if (!tile || !oldRect || reduceMotion || typeof tile.animate !== 'function') {
      afterSlide();
      onDone();
      return;
    }

    const newRect = tile.getBoundingClientRect();
    const dx = oldRect.left - newRect.left;
    const dy = oldRect.top - newRect.top;
    if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) {
      afterSlide();
      onDone();
      return;
    }

    boardEl.classList.add('is-moving');
    const animation = tile.animate(
      [
        { transform: `translate(${dx}px, ${dy}px)` },
        { transform: 'translate(0px, 0px)' },
      ],
      {
        duration: 190,
        easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
      },
    );
    activeAnimation = animation;

    let settled = false;
    let fallbackTimer = 0;
    const settle = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(fallbackTimer);
      if (activeAnimation === animation) activeAnimation = null;
      afterSlide();
      onDone();
    };
    // 动画结束事件通常会在 190ms 后触发；兜底定时器避免后台标签页节流时卡住输入。
    fallbackTimer = window.setTimeout(settle, 360);
    animation.addEventListener('finish', settle, { once: true });
    animation.addEventListener('cancel', settle, { once: true });
  }

  boardEl.addEventListener('click', (event) => {
    if (resolved || moving) return;
    const button = event.target instanceof Element
      ? event.target.closest('[data-gecko-tile]')
      : null;
    if (!button) return;
    const position = Number(button.dataset.geckoPos);
    const blankPosition = tiles.indexOf(blankId);

    if (!neighbors(blankPosition).includes(position)) {
      setFeedback('只有空格旁边的图块能滑动。', 'error');
      audio?.deny();
      return;
    }

    const tileId = tiles[position];
    const oldRect = button.getBoundingClientRect();
    swap(tiles, blankPosition, position);
    moving = true;
    renderBoard();
    audio?.tileMove?.();

    const landedCorrectly = tileId === blankPosition;
    animateTileSlide(oldRect, tileId, () => {
      if (resolved) return;
      if (landedCorrectly) audio?.tileCorrect?.();
      if (isSolved()) {
        finish();
        return;
      }
      setFeedback('图块滑动了一格。', 'neutral');
    });
  });

  shuffleTiles();
  renderBoard();
  setFeedback('', 'neutral');

  return {
    destroy() {
      resolved = true;
      activeAnimation?.cancel();
      activeAnimation = null;
      afterSlide();
    },
  };
}
