import { assetUrl } from '../../utils/assets.js';
import { escapeHtml } from '../../utils/html.js';

const SQRT3 = Math.sqrt(3);
const ROW_STEP = SQRT3 / 2;
const CELL_HEIGHT = 2 / SQRT3;

function cellKey(q, r) {
  return `${q},${r}`;
}

/**
 * 戴冠郎「围鸡」：仿 Trap the Cat 的六边形棋盘围堵。
 * 玩家点击空格落下封子，老雄鸡每回合朝最近的出口走一步；
 * 它走到棋盘外圈即逃出，本局重置；所有通往边缘的路被堵死即定影。
 */
export function mountTrapGame({
  container,
  definition,
  audio = null,
  setFeedback,
  setProgress,
  onSolved,
}) {
  const boardDef = definition.board ?? {};
  const radius = Math.max(2, Number(boardDef.radius) || 4);
  const wallCount = Math.max(0, Number(boardDef.walls ?? 10));
  const start = { q: 0, r: 0 };

  let walls = new Set();
  let blocked = new Set();
  let rooster = { ...start };
  let locked = false;
  let resolved = false;
  let escaped = false;
  let moveCount = 0;
  let escapeTimer = 0;
  let settleTimer = 0;

  const cells = [];
  for (let q = -radius; q <= radius; q += 1) {
    for (let r = -radius; r <= radius; r += 1) {
      if (Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r)) > radius) continue;
      const edge = Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r)) === radius;
      cells.push({
        q,
        r,
        key: cellKey(q, r),
        edge,
        x: q + r / 2,
        y: r * ROW_STEP,
      });
    }
  }
  const cellByKey = new Map(cells.map((cell) => [cell.key, cell]));

  const minX = Math.min(...cells.map((cell) => cell.x)) - 0.5;
  const maxX = Math.max(...cells.map((cell) => cell.x)) + 0.5;
  const minY = Math.min(...cells.map((cell) => cell.y)) - CELL_HEIGHT / 2;
  const maxY = Math.max(...cells.map((cell) => cell.y)) + CELL_HEIGHT / 2;
  const boardWidth = maxX - minX;
  const boardHeight = maxY - minY;

  function centerPercent(q, r) {
    const cell = cellByKey.get(cellKey(q, r));
    return {
      left: ((cell.x - minX) / boardWidth) * 100,
      top: ((cell.y - minY) / boardHeight) * 100,
    };
  }

  function isEdge(q, r) {
    return Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r)) === radius;
  }

  function neighbors(q, r) {
    const axes = [
      [1, 0],
      [1, -1],
      [0, -1],
      [-1, 0],
      [-1, 1],
      [0, 1],
    ];
    const result = [];
    for (const [dq, dr] of axes) {
      const nq = q + dq;
      const nr = r + dr;
      if (Math.max(Math.abs(nq), Math.abs(nr), Math.abs(nq + nr)) <= radius) {
        result.push({ q: nq, r: nr });
      }
    }
    return result;
  }

  /**
   * 从老雄鸡所在格出发，沿空格寻找最近的出口。
   * 返回路径包含起点；没有路可走时返回 null。
   * 同距时按固定邻居顺序取路，方便玩家预判。
   */
  function findPath(startCell, blockedSet) {
    const startKey = cellKey(startCell.q, startCell.r);
    if (blockedSet.has(startKey)) return null;
    if (isEdge(startCell.q, startCell.r)) return [startCell];

    const queue = [startCell];
    const parents = new Map([[startKey, null]]);
    let head = 0;

    while (head < queue.length) {
      const current = queue[head];
      head += 1;

      if (isEdge(current.q, current.r)) {
        const path = [];
        let currentKey = cellKey(current.q, current.r);
        while (currentKey !== null) {
          const [q, r] = currentKey.split(',').map(Number);
          path.push({ q, r });
          currentKey = parents.get(currentKey);
        }
        path.reverse();
        return path;
      }

      for (const next of neighbors(current.q, current.r)) {
        const nextKey = cellKey(next.q, next.r);
        if (blockedSet.has(nextKey) || parents.has(nextKey)) continue;
        parents.set(nextKey, cellKey(current.q, current.r));
        queue.push(next);
      }
    }

    return null;
  }

  function generateWalls() {
    const protectedKeys = new Set([cellKey(start.q, start.r)]);
    for (const next of neighbors(start.q, start.r)) {
      protectedKeys.add(cellKey(next.q, next.r));
    }
    const candidates = cells.filter((cell) => !protectedKeys.has(cell.key));
    const count = Math.min(wallCount, candidates.length);

    for (let attempt = 0; attempt < 60; attempt += 1) {
      const pool = candidates.slice();
      for (let i = pool.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      const nextWalls = new Set(pool.slice(0, count).map((cell) => cell.key));
      if (findPath(start, nextWalls)) return nextWalls;
    }

    return new Set();
  }

  const cellWidthPercent = (1 / boardWidth) * 100;
  const cellHeightPercent = (CELL_HEIGHT / boardHeight) * 100;
  // 雄鸡立绘 716×851，宽度取 0.88 个格宽时高度约 0.91 个格高，
  // 连鸡冠与脚都能收在六边形格子的上下边界内。
  const roosterWidthPercent = cellWidthPercent * 0.88;

  container.innerHTML = `
    <div class="capture-trap">
      <div
        class="capture-trap__board"
        data-trap-board
        role="group"
        aria-label="围鸡棋盘"
        style="aspect-ratio:${boardWidth} / ${boardHeight}"
      >
        ${cells
          .map((cell) => {
            const position = centerPercent(cell.q, cell.r);
            return `
              <button
                class="capture-trap__cell${cell.edge ? ' is-edge' : ''}"
                type="button"
                data-trap-cell="${cell.key}"
                aria-label="${cell.edge ? '出口' : '棋盘格'}"
                style="left:${position.left.toFixed(3)}%;top:${position.top.toFixed(3)}%;width:${cellWidthPercent.toFixed(3)}%;height:${cellHeightPercent.toFixed(3)}%"
              ></button>
            `;
          })
          .join('')}
        <img
          class="capture-trap__rooster"
          src="${escapeHtml(assetUrl(definition.roosterSprite ?? 'assets/objects/spirit-rooster.png'))}"
          alt="戴冠郎"
          aria-hidden="true"
          draggable="false"
          style="width:${roosterWidthPercent.toFixed(3)}%"
        />
      </div>
      <div class="capture-trap__tools">
        <div class="capture-trap__legend" aria-hidden="true">
          <span><i class="is-exit"></i>出口</span>
          <span><i class="is-wall"></i>旧封</span>
          <span><i class="is-blocked"></i>封子</span>
          <span><i class="is-rooster"></i>雄鸡</span>
        </div>
        <button class="capture-trap__reset" type="button" data-trap-reset>换一局</button>
      </div>
    </div>
  `;

  const root = container.querySelector('.capture-trap');
  const boardEl = container.querySelector('[data-trap-board]');
  const roosterEl = container.querySelector('.capture-trap__rooster');
  const resetBtn = container.querySelector('[data-trap-reset]');
  const cellButtons = new Map(
    [...container.querySelectorAll('[data-trap-cell]')].map((button) => [
      button.dataset.trapCell,
      button,
    ]),
  );

  function positionRooster() {
    const position = centerPercent(rooster.q, rooster.r);
    roosterEl.style.left = `${position.left.toFixed(3)}%`;
    roosterEl.style.top = `${position.top.toFixed(3)}%`;
  }

  function describeCell(cell) {
    if (rooster.q === cell.q && rooster.r === cell.r) return '老雄鸡所在格';
    if (walls.has(cell.key)) return '旧封';
    if (blocked.has(cell.key)) return '封子';
    if (cell.edge) return '出口，空格';
    return '空格';
  }

  function syncCells() {
    const disabled = resolved || escaped;
    for (const cell of cells) {
      const button = cellButtons.get(cell.key);
      if (!button) continue;
      const isWall = walls.has(cell.key);
      const isBlocked = blocked.has(cell.key) && !isWall;
      const isRooster = rooster.q === cell.q && rooster.r === cell.r;
      button.classList.toggle('is-wall', isWall);
      button.classList.toggle('is-blocked', isBlocked);
      button.classList.toggle('is-rooster', isRooster);
      button.disabled = disabled;
      button.setAttribute('aria-label', describeCell(cell));
    }
  }

  function paintRoundState() {
    root.classList.toggle('is-resolved', resolved);
    root.classList.toggle('is-escaped', escaped);
    boardEl.classList.toggle('is-busy', locked && !resolved && !escaped);
  }

  function resetRound({ reshuffle = false, message = '' } = {}) {
    window.clearTimeout(escapeTimer);
    window.clearTimeout(settleTimer);
    if (reshuffle) walls = generateWalls();
    blocked = new Set(walls);
    rooster = { ...start };
    locked = false;
    resolved = false;
    escaped = false;
    moveCount = 0;
    positionRooster();
    syncCells();
    paintRoundState();
    setProgress(definition.initialProgress ?? '未围住 · 已落 0 子');
    setFeedback(
      message || '点空格落子；每落一子，它就会向最近的出口走一步。',
      'neutral',
    );
  }

  function finishWin() {
    resolved = true;
    locked = false;
    escaped = false;
    syncCells();
    paintRoundState();
    setProgress('已围住');
    setFeedback(definition.successMessage ?? '退路尽封。', 'success');
    audio?.success();
    onSolved?.();
  }

  function escapeRound() {
    escaped = true;
    locked = true;
    syncCells();
    paintRoundState();
    setProgress('它逃走了');
    setFeedback(definition.escapeMessage ?? '它从边缘溜走了，这一局重来。', 'error');
    audio?.deny();
    window.clearTimeout(escapeTimer);
    escapeTimer = window.setTimeout(() => {
      if (resolved) return;
      resetRound({ reshuffle: false, message: '这一局从头再来。' });
    }, 900);
  }

  boardEl.addEventListener('click', (event) => {
    if (resolved || escaped || locked) return;
    const button = event.target instanceof Element
      ? event.target.closest('[data-trap-cell]')
      : null;
    if (!button) return;
    const [q, r] = button.dataset.trapCell.split(',').map(Number);
    const key = cellKey(q, r);
    const currentRooster = rooster.q === q && rooster.r === r;

    if (currentRooster) {
      setFeedback('老雄鸡就在这一格。', 'error');
      audio?.deny();
      return;
    }
    if (walls.has(key) || blocked.has(key)) {
      setFeedback('这一格已经封住了。', 'error');
      audio?.deny();
      return;
    }

    locked = true;
    blocked.add(key);
    moveCount += 1;
    syncCells();
    paintRoundState();
    audio?.select();
    setProgress(`未围住 · 已落 ${moveCount} 子`);

    const path = findPath(rooster, blocked);
    if (!path) {
      finishWin();
      return;
    }

    const next = path[1];
    if (!next) {
      finishWin();
      return;
    }

    rooster = { q: next.q, r: next.r };
    positionRooster();
    syncCells();

    if (isEdge(next.q, next.r)) {
      escapeRound();
      return;
    }

    setFeedback('它朝最近的出口走了一步。', 'neutral');
    window.clearTimeout(settleTimer);
    settleTimer = window.setTimeout(() => {
      if (resolved || escaped) return;
      locked = false;
      paintRoundState();
      setFeedback('轮到你了：继续封住它的去路。', 'neutral');
    }, 280);
  });

  resetBtn.addEventListener('click', () => {
    if (resolved) return;
    window.clearTimeout(escapeTimer);
    window.clearTimeout(settleTimer);
    resetRound({ reshuffle: true, message: '换了一局，重新围它。' });
    audio?.click();
  });

  resetRound({ reshuffle: true });

  return {
    destroy() {
      resolved = true;
      escaped = true;
      locked = true;
      window.clearTimeout(escapeTimer);
      window.clearTimeout(settleTimer);
    },
  };
}
