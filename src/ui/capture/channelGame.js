import { assetUrl } from '../../utils/assets.js';
import { escapeHtml } from '../../utils/html.js';

const ROTATE_DIRECTION = { N: 'E', E: 'S', S: 'W', W: 'N' };
const OPPOSITE_DIRECTION = { N: 'S', S: 'N', E: 'W', W: 'E' };
const DIRECTION_VECTOR = { N: [0, -1], E: [1, 0], S: [0, 1], W: [-1, 0] };

function rotateEdges(edges = [], turns = 0) {
  let result = [...edges];
  for (let i = 0; i < turns; i += 1) {
    result = result.map((direction) => ROTATE_DIRECTION[direction]);
  }
  return result;
}

function channelPath(kind) {
  if (kind === 'straight') return 'M 0 50 H 100';
  return 'M 0 50 H 50 V 100';
}

/**
 * 毛生「引水」：转动石槽，让水流从阶前通到墙角。
 * 石槽接通后，毛生的墨影才会从水汽里浮现。
 */
export function mountChannelGame({
  container,
  definition,
  audio = null,
  setFeedback,
  setProgress,
  onSolved,
}) {
  const { cols, rows } = definition.grid;
  const tiles = (definition.tiles ?? []).map((tile) => ({
    ...tile,
    turns: Math.floor(Math.random() * 4),
  }));
  const tileById = new Map(tiles.map((tile) => [tile.id, tile]));
  const tileByCell = new Map(tiles.map((tile) => [`${tile.col},${tile.row}`, tile]));

  const startTile = tileByCell.get(`${definition.start.col},${definition.start.row}`);
  const exitTile = tileByCell.get(`${definition.exit.col},${definition.exit.row}`);

  let rotations = 0;
  let resolved = false;

  const edgesFor = (tile) => rotateEdges(tile.baseEdges, tile.turns);

  function currentlySolved() {
    if (!startTile || !exitTile) return false;
    if (!edgesFor(startTile).includes(definition.start.side)) return false;

    const visited = new Set([startTile.id]);
    const queue = [startTile];

    while (queue.length) {
      const tile = queue.shift();
      const edges = edgesFor(tile);

      for (const direction of edges) {
        // 起点水源边与终点出水边都通向场景外，不按普通相邻石槽处理
        if (tile === startTile && direction === definition.start.side) continue;
        if (tile === exitTile && direction === definition.exit.side) return true;

        const [dx, dy] = DIRECTION_VECTOR[direction];
        const neighbor = tileByCell.get(`${tile.col + dx},${tile.row + dy}`);
        if (!neighbor) continue;
        if (!edgesFor(neighbor).includes(OPPOSITE_DIRECTION[direction])) continue;
        if (!visited.has(neighbor.id)) {
          visited.add(neighbor.id);
          queue.push(neighbor);
        }
      }
    }

    return false;
  }

  // 初始摆位不能直接通关
  for (let attempt = 0; attempt < 8 && currentlySolved(); attempt += 1) {
    const tile = tiles[Math.floor(Math.random() * tiles.length)];
    if (tile) tile.turns = (tile.turns + 1) % 4;
  }

  container.innerHTML = `
    <div class="capture-channel">
      <aside class="capture-channel__reward" aria-hidden="true">
        <span class="capture-channel__reward-kicker">墙角湿影</span>
        <img
          class="capture-channel__reward-image"
          src="${escapeHtml(assetUrl(definition.reward))}"
          alt=""
          draggable="false"
        />
      </aside>

      <div class="capture-channel__board-wrap">
        <span class="capture-channel__source">阶前水迹</span>
        <div
          class="capture-channel__board"
          style="--cols:${cols};--rows:${rows}"
          aria-label="旋转石槽引水"
        ></div>
        <span class="capture-channel__exit">墙角</span>
      </div>
    </div>
  `;

  const rewardEl = container.querySelector('.capture-channel__reward');
  const boardEl = container.querySelector('.capture-channel__board');

  function renderBoard() {
    const cells = [];
    for (let row = 0; row < rows; row += 1) {
      for (let col = 0; col < cols; col += 1) {
        const tile = tileByCell.get(`${col},${row}`);
        if (!tile) {
          cells.push('<span class="capture-channel__stone" aria-hidden="true"></span>');
          continue;
        }
        cells.push(`
          <button
            class="capture-channel__tile"
            type="button"
            data-channel-tile="${escapeHtml(tile.id)}"
            aria-label="转动石槽"
          >
            <span
              class="capture-channel__tile-art"
              style="transform:rotate(${tile.turns * 90}deg)"
              aria-hidden="true"
            >
              <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="${channelPath(tile.kind)}" />
              </svg>
            </span>
          </button>
        `);
      }
    }
    boardEl.innerHTML = cells.join('');
  }

  renderBoard();
  setProgress(definition.initialProgress ?? '水路未通');
  setFeedback('', 'neutral');

  function rotateTile(tile, button) {
    tile.turns = (tile.turns + 1) % 4;
    rotations += 1;
    const art = button.querySelector('.capture-channel__tile-art');
    if (art) art.style.transform = `rotate(${tile.turns * 90}deg)`;
    audio?.select();
    if (rotations >= 9 && rotations % 3 === 0) {
      setFeedback('水从阶前进入，要沿着石槽绕过左下角，再往右上走。', 'neutral');
    }

    if (currentlySolved() && !resolved) {
      resolved = true;
      boardEl.classList.add('is-flowing');
      rewardEl.classList.add('is-revealed');
      setProgress('水路已通');
      setFeedback(definition.successMessage, 'success');
      onSolved?.();
    }
  }

  boardEl.addEventListener('click', (event) => {
    if (resolved) return;
    const button = event.target instanceof Element
      ? event.target.closest('[data-channel-tile]')
      : null;
    if (!button) return;
    const tile = tileById.get(button.dataset.channelTile);
    if (!tile) return;
    rotateTile(tile, button);
  });

  return {
    destroy() {
      resolved = true;
    },
  };
}
