/**
 * ClueSystem
 * ------------------------------------------------------------------
 * 只负责线索的收集、查询与订阅，不直接操作 DOM。
 * 界面（HUD、线索册、推理面板）通过 subscribe / 查询方法得到状态。
 */
export class ClueSystem {
  constructor(clueDefinitions = []) {
    this.definitions = [...clueDefinitions];
    this.byId = new Map(this.definitions.map((clue) => [clue.id, clue]));
    this.found = new Set();
    this.listeners = new Set();
  }

  /**
   * 录入一条线索。
   * @returns {{ added: boolean, clue: object | null }}
   */
  collect(id) {
    const clue = this.byId.get(id) ?? null;
    if (!clue || this.found.has(id)) {
      return { added: false, clue };
    }
    this.found.add(id);
    this.emit();
    return { added: true, clue };
  }

  has(id) {
    return this.found.has(id);
  }

  hasAll(ids = []) {
    return ids.every((id) => this.found.has(id));
  }

  get(id) {
    return this.byId.get(id) ?? null;
  }

  getAll() {
    return [...this.definitions];
  }

  getFound() {
    return this.definitions.filter((clue) => this.found.has(clue.id));
  }

  getMissing(ids = []) {
    return ids.filter((id) => !this.found.has(id));
  }

  count() {
    return this.found.size;
  }

  total() {
    return this.definitions.length;
  }

  countByCategory(category) {
    return this.definitions.filter((clue) => clue.category === category).length;
  }

  foundByCategory(category) {
    return this.definitions.filter(
      (clue) => clue.category === category && this.found.has(clue.id),
    ).length;
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  emit() {
    for (const listener of this.listeners) {
      listener(this);
    }
  }

  reset() {
    this.found.clear();
    this.emit();
  }
}

export default ClueSystem;
