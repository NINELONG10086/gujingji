/**
 * ProgressSystem
 * ------------------------------------------------------------------
 * 回目解锁进度：
 * - 第一回默认解锁；
 * - 通关当前回后，按 LEVELS 顺序解锁下一回；
 * - 进度写入 localStorage，刷新后保留；
 * - 只保存“已通关回目”，解锁状态由顺序与已通关集合推导。
 */
const PROGRESS_KEY = 'gujing-progress-v1';

export class ProgressSystem {
  constructor({ levels = [], storage = null } = {}) {
    this.levels = levels;
    this.storage =
      storage ?? (typeof window !== 'undefined' ? window.localStorage : null);
    this.completed = new Set(this.read());
  }

  read() {
    try {
      const raw = this.storage?.getItem(PROGRESS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed?.completed)) return [];
      return parsed.completed.filter((id) => typeof id === 'string');
    } catch {
      return [];
    }
  }

  write() {
    try {
      this.storage?.setItem(
        PROGRESS_KEY,
        JSON.stringify({ completed: [...this.completed] }),
      );
    } catch {
      /* localStorage 不可用时只保留本次会话内的进度 */
    }
  }

  isCompleted(levelId) {
    return this.completed.has(levelId);
  }

  isUnlocked(levelId) {
    const index = this.levels.findIndex((level) => level.id === levelId);
    if (index < 0) return false;
    if (index === 0) return true;
    return this.levels.slice(0, index).every((level) => this.completed.has(level.id));
  }

  complete(levelId) {
    if (!this.levels.some((level) => level.id === levelId)) return false;
    const wasCompleted = this.completed.has(levelId);
    this.completed.add(levelId);
    if (!wasCompleted) this.write();
    return true;
  }

  getNextLevel(levelId) {
    const index = this.levels.findIndex((level) => level.id === levelId);
    if (index < 0) return null;
    return this.levels[index + 1] ?? null;
  }

  /** 默认选中“第一回尚未通关”的回目；全部通关后停在终章。 */
  getFrontierLevel() {
    const next = this.levels.find((level) => !this.completed.has(level.id));
    return next ?? this.levels[this.levels.length - 1] ?? null;
  }

  getUnlockedLevels() {
    return this.levels.filter((level) => this.isUnlocked(level.id));
  }
}

export default ProgressSystem;
