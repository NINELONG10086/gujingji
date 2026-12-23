/**
 * 老狸红线关的红绳几何。
 *
 * 第二部分没有狐狸，只有五根各自独立的完整红绳。五只绳环沿一条斜线排开：
 * 每一根绳子的自由端都压在上一根的绳环里，而它自己的绳环又压着下一根的自由端。
 * 所以第一根是最外端；第一根不解，第二根的端头就抽不出来。后面依次类推。
 * 这里只负责预设路径、控制点、贝塞尔采样、交叉判定与绳环/目标数据；
 * 不处理 DOM，也不处理鼠标事件。
 */
export const VIEW = { width: 1280, height: 720 };

export const ROPE_ORDER = ['huashan', 'chen', 'chai', 'li', 'yingwu'];

// 每根绳子自己的绳环中心与半径。绳环 L1 压住第二根的左端，L2 压住第三根……
// L5 是第五根最后的中心结。
export const LOOPS = {
  huashan: { center: { x: 300, y: 200 }, radius: 64 },
  chen: { center: { x: 520, y: 300 }, radius: 64 },
  chai: { center: { x: 740, y: 390 }, radius: 64 },
  li: { center: { x: 960, y: 480 }, radius: 64 },
  yingwu: { center: { x: 1120, y: 580 }, radius: 64 },
};

const LOOP_RADIUS = 64;

// 每根绳子的自由端 A 与另一端 B。A2 在 L1 中心，A3 在 L2 中心……
// 也就是“后一根的端头，正被前一根的绳环套住”。
export const CHAIN = {
  huashan: { start: { x: 110, y: 135 }, end: { x: 235, y: 285 } },
  chen: { start: LOOPS.huashan.center, end: { x: 450, y: 390 } },
  chai: { start: LOOPS.chen.center, end: { x: 670, y: 485 } },
  li: { start: LOOPS.chai.center, end: { x: 890, y: 575 } },
  yingwu: { start: LOOPS.li.center, end: { x: 1210, y: 680 } },
};

export const GUIDES = {
  huashan: {
    target: { x: 50, y: 80, radius: 48 },
  },
  chen: {
    points: [
      { x: 300, y: 200 },
      { x: 400, y: 235 },
      { x: 520, y: 300 },
      { x: 605, y: 335 },
      { x: 680, y: 390 },
    ],
    ring: { ...LOOPS.chen.center, radius: LOOPS.chen.radius },
    tolerance: 46,
    target: { x: 680, y: 390, radius: 46 },
  },
  chai: {
    loopCenter: { ...LOOPS.chai.center },
    baseRadius: LOOP_RADIUS,
    expandRadius: 94,
    maxRadius: 114,
    target: { x: 900, y: 550, radius: 48 },
  },
  li: {
    points: [
      { x: 740, y: 390 },
      { x: 840, y: 435 },
      { x: 960, y: 480 },
      { x: 1025, y: 535 },
      { x: 1090, y: 600 },
    ],
    target: { x: 1090, y: 600, radius: 46 },
    tolerance: 46,
  },
  yingwu: {
    pin: { x: 870, y: 390, radius: 48 },
    rightTarget: { x: 1140, y: 610, radius: 48 },
    knotTarget: { x: 1120, y: 430, radius: 48 },
  },
};

// 固定顺序：前一根的绳环压着后一根的自由端；因此上/下关系也按顺序压住。
// 这里不再随机交错，避免五根同色红绳绞在一起看不清。
const PAIR_TOP = {
  'huashan|chen': 'huashan',
  'huashan|chai': 'huashan',
  'huashan|li': 'huashan',
  'huashan|yingwu': 'huashan',
  'chen|chai': 'chen',
  'chen|li': 'chen',
  'chen|yingwu': 'chen',
  'chai|li': 'chai',
  'chai|yingwu': 'chai',
  'li|yingwu': 'li',
};

function clonePoint(point) {
  return { x: point.x, y: point.y };
}

function pointOnCircle(center, radius, degrees) {
  const rad = (degrees * Math.PI) / 180;
  return {
    x: center.x + Math.cos(rad) * radius,
    y: center.y + Math.sin(rad) * radius,
  };
}

export function createRopeRuntime() {
  return {
    huashan: { free: clonePoint(CHAIN.huashan.start) },
    chen: { free: clonePoint(CHAIN.chen.start) },
    chai: {
      loopRadius: GUIDES.chai.baseRadius,
      loopAngle: 0,
      free: clonePoint(CHAIN.chai.start),
    },
    li: { free: clonePoint(CHAIN.li.start) },
    yingwu: {
      left: clonePoint(CHAIN.yingwu.start),
      right: clonePoint(CHAIN.yingwu.end),
      knot: clonePoint(LOOPS.yingwu.center),
    },
  };
}

function buildLoopPoints(center, radius, start, end) {
  const points = [clonePoint(start)];
  const entry = pointOnCircle(center, radius, 190);
  points.push(entry);
  for (const degree of [235, 280, 325, 10, 55, 100, 145, 190]) {
    points.push(pointOnCircle(center, radius, degree));
  }
  points.push(clonePoint(end));
  return points;
}

function buildRopePoints(ropeId, runtime) {
  if (ropeId === 'yingwu') {
    return buildLoopPoints(
      runtime.yingwu.knot,
      LOOP_RADIUS,
      runtime.yingwu.left,
      runtime.yingwu.right,
    );
  }
  if (ropeId === 'chai') {
    return buildLoopPoints(
      GUIDES.chai.loopCenter,
      runtime.chai.loopRadius,
      runtime.chai.free,
      CHAIN.chai.end,
    );
  }
  const center = LOOPS[ropeId].center;
  const start = runtime[ropeId].free;
  return buildLoopPoints(center, LOOP_RADIUS, start, CHAIN[ropeId].end);
}

/**
 * Catmull-Rom 转三次贝塞尔：既生成 SVG 路径，也采样为折线供命中/交叉判定。
 */
export function makeCurve(points, samplesPerSegment = 12) {
  if (!points?.length) {
    return { path: '', samples: [] };
  }
  if (points.length === 1) {
    return {
      path: `M ${points[0].x} ${points[0].y}`,
      samples: [clonePoint(points[0])],
    };
  }

  const samples = [clonePoint(points[0])];
  let path = `M ${points[0].x} ${points[0].y}`;

  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const cp1 = {
      x: p1.x + (p2.x - p0.x) / 6,
      y: p1.y + (p2.y - p0.y) / 6,
    };
    const cp2 = {
      x: p2.x - (p3.x - p1.x) / 6,
      y: p2.y - (p3.y - p1.y) / 6,
    };
    path += ` C ${cp1.x} ${cp1.y}, ${cp2.x} ${cp2.y}, ${p2.x} ${p2.y}`;

    for (let step = 1; step <= samplesPerSegment; step += 1) {
      const t = step / samplesPerSegment;
      const u = 1 - t;
      const x =
        u * u * u * p1.x +
        3 * u * u * t * cp1.x +
        3 * u * t * t * cp2.x +
        t * t * t * p2.x;
      const y =
        u * u * u * p1.y +
        3 * u * u * t * cp1.y +
        3 * u * t * t * cp2.y +
        t * t * t * p2.y;
      samples.push({ x, y });
    }
  }

  return { path, samples };
}

export function buildRopeCurve(ropeId, runtime) {
  const points = buildRopePoints(ropeId, runtime);
  return {
    id: ropeId,
    points,
    ...makeCurve(points),
  };
}

export function buildRopeCurves(runtime) {
  return Object.fromEntries(
    ROPE_ORDER.map((ropeId) => [ropeId, buildRopeCurve(ropeId, runtime)]),
  );
}

export function getRopeEnds(ropeId, runtime) {
  if (ropeId === 'yingwu') {
    return {
      start: clonePoint(runtime.yingwu.left),
      end: clonePoint(runtime.yingwu.right),
    };
  }
  return {
    start: clonePoint(runtime[ropeId].free),
    end: clonePoint(CHAIN[ropeId].end),
  };
}

export function getGuideCurve(ropeId) {
  if (ropeId === 'chen') return makeCurve(GUIDES.chen.points);
  if (ropeId === 'li') return makeCurve(GUIDES.li.points);
  return null;
}

export function getActiveHandles(ropeId, phase, runtime) {
  if (ropeId === 'huashan' || ropeId === 'chen' || ropeId === 'li') {
    return [{ id: 'free', ...runtime[ropeId].free, anchor: false }];
  }
  if (ropeId === 'chai') {
    if (phase === 0) {
      return [
        {
          id: 'loop',
          ...pointOnCircle(
            GUIDES.chai.loopCenter,
            runtime.chai.loopRadius,
            (runtime.chai.loopAngle * 180) / Math.PI,
          ),
          anchor: true,
        },
      ];
    }
    return [{ id: 'free', ...runtime.chai.free, anchor: false }];
  }
  if (ropeId === 'yingwu') {
    if (phase === 0) return [{ id: 'left', ...runtime.yingwu.left, anchor: true }];
    if (phase === 1) return [{ id: 'right', ...runtime.yingwu.right, anchor: false }];
    return [{ id: 'knot', ...runtime.yingwu.knot, anchor: false }];
  }
  return [];
}

export function getRopePhaseInfo(ropeId, phase) {
  if (ropeId === 'huashan') {
    return {
      guide: null,
      target: GUIDES.huashan.target,
      hint: '最外面这一根没有被别的绳环套住。按住发亮的线头，直接把它抽出来。',
    };
  }

  if (ropeId === 'chen') {
    return {
      guide: getGuideCurve('chen'),
      ring: GUIDES.chen.ring,
      target: GUIDES.chen.target,
      tolerance: GUIDES.chen.tolerance,
      hint: '上一根的绳环已经松开。顺着虚线，把这一根的线头穿过它自己的绳环。',
    };
  }

  if (ropeId === 'chai') {
    if (phase === 0) {
      return {
        loop: { ...GUIDES.chai.loopCenter, radius: GUIDES.chai.expandRadius },
        hint: '先按住绳环上的结，把绳环拉大；前一根松开后，这只环才转得动。',
      };
    }
    return {
      guide: null,
      target: GUIDES.chai.target,
      hint: '绳环已松，再把线头拖到右下方的光处。',
    };
  }

  if (ropeId === 'li') {
    return {
      guide: getGuideCurve('li'),
      target: GUIDES.li.target,
      tolerance: GUIDES.li.tolerance,
      hint: '沿着逆路把线头抽回来；它原先穿在绳环里，逆着来路才能退出。',
    };
  }

  if (ropeId === 'yingwu') {
    if (phase === 0) {
      return {
        target: GUIDES.yingwu.pin,
        hint: '前四根都已松开。先按住左端，把它拖到左边的钉上固定。',
        anchorLabel: '固定',
      };
    }
    if (phase === 1) {
      return {
        target: GUIDES.yingwu.rightTarget,
        hint: '左端已固定，再把右端拖到右边的光处。',
      };
    }
    return {
      target: GUIDES.yingwu.knotTarget,
      hint: '两端都稳住了，最后把中心结向上拉开。',
      anchorLabel: '解结',
    };
  }

  return { hint: '' };
}

export function nearestPointOnSamples(samples, point) {
  let best = {
    distance: Infinity,
    x: 0,
    y: 0,
    ratio: 0,
    index: 0,
  };
  if (!samples?.length) return best;
  if (samples.length === 1) {
    const only = samples[0];
    return {
      distance: Math.hypot(point.x - only.x, point.y - only.y),
      x: only.x,
      y: only.y,
      ratio: 0,
      index: 0,
    };
  }

  for (let i = 0; i < samples.length - 1; i += 1) {
    const a = samples[i];
    const b = samples[i + 1];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const lengthSq = dx * dx + dy * dy || 1;
    const t = Math.max(
      0,
      Math.min(1, ((point.x - a.x) * dx + (point.y - a.y) * dy) / lengthSq),
    );
    const x = a.x + dx * t;
    const y = a.y + dy * t;
    const distance = Math.hypot(point.x - x, point.y - y);
    if (distance < best.distance) {
      best = {
        distance,
        x,
        y,
        ratio: (i + t) / (samples.length - 1),
        index: i,
      };
    }
  }
  return best;
}

export function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function ropeAbove(firstId, secondId) {
  const [a, b] = ROPE_ORDER.indexOf(firstId) < ROPE_ORDER.indexOf(secondId)
    ? [firstId, secondId]
    : [secondId, firstId];
  return PAIR_TOP[`${a}|${b}`] ?? b;
}

function segmentIntersection(a, b, c, d) {
  const r = { x: b.x - a.x, y: b.y - a.y };
  const s = { x: d.x - c.x, y: d.y - c.y };
  const denominator = r.x * s.y - r.y * s.x;
  if (Math.abs(denominator) < 0.0001) return null;
  const t = ((c.x - a.x) * s.y - (c.y - a.y) * s.x) / denominator;
  const u = ((c.x - a.x) * r.y - (c.y - a.y) * r.x) / denominator;
  if (t < 0 || t > 1 || u < 0 || u > 1) return null;
  return { x: a.x + r.x * t, y: a.y + r.y * t };
}

function bridgePathFromSamples(samples, centerIndex, halfSpan = 2) {
  const from = Math.max(1, centerIndex - halfSpan);
  const to = Math.min(samples.length - 2, centerIndex + halfSpan);
  if (to <= from) return '';
  const points = samples.slice(from, to + 1);
  return makeCurve(points, 4).path;
}

/**
 * 返回所有交叉处的“上绳桥段”。主渲染按这些桥段盖住下绳，形成明确的上下层次。
 */
export function computeBridges(curves, doneIds = new Set()) {
  const activeIds = ROPE_ORDER.filter((id) => !doneIds.has(id));
  const bridges = [];
  const seen = new Set();

  for (let a = 0; a < activeIds.length; a += 1) {
    for (let b = a + 1; b < activeIds.length; b += 1) {
      const firstId = activeIds[a];
      const secondId = activeIds[b];
      const topId = ropeAbove(firstId, secondId);
      const underId = topId === firstId ? secondId : firstId;
      const topCurve = curves[topId];
      const underCurve = curves[underId];
      if (!topCurve || !underCurve) continue;
      const topSamples = topCurve.samples;
      const underSamples = underCurve.samples;

      for (let i = 0; i < topSamples.length - 2; i += 2) {
        for (let j = 0; j < underSamples.length - 2; j += 2) {
          const hit = segmentIntersection(
            topSamples[i],
            topSamples[i + 2],
            underSamples[j],
            underSamples[j + 2],
          );
          if (!hit) continue;

          let nearestIndex = i;
          let nearestDistance = Infinity;
          for (let scan = Math.max(0, i - 2); scan <= Math.min(topSamples.length - 1, i + 4); scan += 1) {
            const d = distance(topSamples[scan], hit);
            if (d < nearestDistance) {
              nearestDistance = d;
              nearestIndex = scan;
            }
          }
          const dedupe = `${topId}|${underId}|${Math.round(hit.x / 7)}|${Math.round(hit.y / 7)}`;
          if (seen.has(dedupe)) continue;
          seen.add(dedupe);
          const path = bridgePathFromSamples(topSamples, nearestIndex);
          if (!path) continue;
          bridges.push({
            id: dedupe,
            topId,
            underId,
            path,
            x: hit.x,
            y: hit.y,
          });
        }
      }
    }
  }

  return bridges;
}

export default {
  VIEW,
  ROPE_ORDER,
  LOOPS,
  CHAIN,
  GUIDES,
  createRopeRuntime,
  makeCurve,
  buildRopeCurve,
  buildRopeCurves,
  getRopeEnds,
  getGuideCurve,
  getActiveHandles,
  getRopePhaseInfo,
  nearestPointOnSamples,
  distance,
  computeBridges,
};
