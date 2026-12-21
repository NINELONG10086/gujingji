import { defineConfig } from 'vite';

export default defineConfig({
  // 相对基址，dist 可直接放在任意静态目录下运行
  base: '/gujingji/',
  server: {
    host: '127.0.0.1',
    port: 5173,
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
  },
});
