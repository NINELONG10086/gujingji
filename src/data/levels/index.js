import { SONGSHAN_LEVEL } from './songshan.js';
import { ZHANGQI_LEVEL } from './zhangqi.js';
import { LIFU_LEVEL } from './lifu.js';
import { YINGWU_LEVEL } from './yingwu.js';
import { LUSHAN_LEVEL } from './lushan.js';

/**
 * 已经开放的回目。
 * menu 字段供卷首切换回目时使用；新增回目只需在此登记并补一份关卡数据。
 */
export const LEVELS = [
  SONGSHAN_LEVEL,
  ZHANGQI_LEVEL,
  LIFU_LEVEL,
  YINGWU_LEVEL,
  LUSHAN_LEVEL,
];

export const DEFAULT_LEVEL_ID = LEVELS[0].id;

export function getLevelById(id) {
  return LEVELS.find((level) => level.id === id) ?? LEVELS[0];
}

export default LEVELS;
