/**
 * 将 public/ 下的素材路径转换为带 Vite base 的地址。
 * 例如 'assets/backgrounds/songshan-hall.png' -> '/assets/...' 或 './assets/...'
 */
export function assetUrl(path) {
  const clean = String(path).replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${clean}`;
}
