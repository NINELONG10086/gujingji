/**
 * 老狸红线关的独立状态机。
 * 只负责：固定顺序、每根绳子的状态、阶段、已看过的旧梦。
 * 不操作 DOM，也不处理鼠标坐标。
 */
export class FoxThreadState {
  constructor(identities = []) {
    this.identities = identities;
    this.currentIndex = 0;
    this.seen = new Set();
    this.ropes = identities.map((identity, index) => ({
      id: identity.id,
      index,
      status: index === 0 ? 'active' : 'locked',
      phase: 0,
    }));
  }

  get activeIndex() {
    return this.currentIndex;
  }

  get activeRope() {
    return this.ropes[this.currentIndex] ?? null;
  }

  get activeIdentity() {
    return this.identities[this.currentIndex] ?? null;
  }

  get allDone() {
    return this.ropes.every((rope) => rope.status === 'done');
  }

  getRope(id) {
    return this.ropes.find((rope) => rope.id === id) ?? null;
  }

  isActive(id) {
    return this.activeRope?.id === id && this.activeRope.status === 'active';
  }

  setPhase(id, phase) {
    const rope = this.getRope(id);
    if (!rope || rope.status !== 'active') return false;
    rope.phase = phase;
    return true;
  }

  /**
   * 完成当前激活的绳子；下一根立即成为唯一可操作的绳子。
   * @returns {{ done: boolean, allDone: boolean } | null}
   */
  completeActive() {
    const rope = this.activeRope;
    if (!rope || rope.status !== 'active') return null;
    rope.status = 'done';
    this.currentIndex += 1;
    const next = this.ropes[this.currentIndex];
    if (next) next.status = 'active';
    return { done: true, allDone: this.allDone };
  }

  markSeen(id) {
    if (!this.identities.some((identity) => identity.id === id)) return;
    this.seen.add(id);
  }

  isSeen(id) {
    return this.seen.has(id);
  }

  nextUnseen() {
    return this.identities.find((identity) => !this.seen.has(identity.id)) ?? null;
  }
}

export default FoxThreadState;
