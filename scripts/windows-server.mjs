import http from 'node:http';
import { createReadStream, existsSync } from 'node:fs';
import { stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';

/**
 * Windows 便携包本地服务器。
 * 只监听 127.0.0.1，在浏览器里打开 app/ 下的静态游戏；
 * 不依赖 npm 或网络，双击启动后自动挑一个本地端口。
 */
const here = path.dirname(fileURLToPath(import.meta.url));
const appRoot = path.join(here, 'app');
const noOpen = process.argv.includes('--no-open') || process.env.GUJING_NO_BROWSER === '1';
const startPort = 4173;
const maxPortTries = 20;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.ogg': 'audio/ogg',
  '.txt': 'text/plain; charset=utf-8',
};

function send(res, status, body, headers = {}) {
  const payload = Buffer.from(body);
  res.writeHead(status, {
    'Content-Type': 'text/plain; charset=utf-8',
    'Content-Length': payload.length,
    ...headers,
  });
  res.end(payload);
}

function resolveRequestPath(urlPath) {
  const requested = urlPath === '/' ? '/index.html' : urlPath;
  const decoded = decodeURIComponent(requested);
  const filePath = path.resolve(appRoot, `.${decoded}`);
  const relative = path.relative(appRoot, filePath);
  if (relative.startsWith('..') || path.isAbsolute(relative)) return null;
  return filePath;
}

function byteRange(rangeHeader, size) {
  if (!rangeHeader || !rangeHeader.startsWith('bytes=')) return null;
  const [startText, endText] = rangeHeader.slice(6).split('-');
  if (startText === '' && endText === '') return null;
  const suffix = startText === '';
  let start = suffix ? size - Number(endText) : Number(startText);
  let end = suffix ? size - 1 : endText === '' ? size - 1 : Number(endText);
  if (!Number.isFinite(start) || !Number.isFinite(end)) return null;
  start = Math.max(0, Math.min(start, size - 1));
  end = Math.max(0, Math.min(end, size - 1));
  if (start > end) return { invalid: true };
  return { start, end };
}

async function handleRequest(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    send(res, 405, 'Method Not Allowed', { Allow: 'GET, HEAD' });
    return;
  }

  let urlPath;
  try {
    urlPath = new URL(req.url, 'http://127.0.0.1').pathname;
  } catch {
    send(res, 400, 'Bad Request');
    return;
  }

  let filePath;
  try {
    filePath = resolveRequestPath(urlPath);
  } catch {
    send(res, 400, 'Bad Request');
    return;
  }
  if (!filePath) {
    send(res, 403, 'Forbidden');
    return;
  }

  let info;
  try {
    info = await stat(filePath);
  } catch {
    send(res, 404, 'Not Found');
    return;
  }
  if (!info.isFile()) {
    send(res, 404, 'Not Found');
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const headers = {
    'Content-Type': MIME[ext] ?? 'application/octet-stream',
    'Accept-Ranges': 'bytes',
    'Cache-Control': path.basename(filePath) === 'index.html' ? 'no-cache' : 'public, max-age=3600',
  };
  const range = byteRange(req.headers.range, info.size);

  if (range?.invalid) {
    send(res, 416, 'Range Not Satisfiable', {
      'Content-Range': `bytes */${info.size}`,
    });
    return;
  }

  if (range) {
    headers['Content-Range'] = `bytes ${range.start}-${range.end}/${info.size}`;
    headers['Content-Length'] = range.end - range.start + 1;
    res.writeHead(206, headers);
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    createReadStream(filePath, { start: range.start, end: range.end }).pipe(res);
    return;
  }

  headers['Content-Length'] = info.size;
  res.writeHead(200, headers);
  if (req.method === 'HEAD') {
    res.end();
    return;
  }
  createReadStream(filePath).pipe(res);
}

function listen(port) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      handleRequest(req, res).catch((error) => {
        console.error(error);
        if (!res.headersSent) send(res, 500, 'Internal Server Error');
        else res.end();
      });
    });
    server.once('error', reject);
    server.listen(port, '127.0.0.1', () => {
      server.removeListener('error', reject);
      resolve(server);
    });
  });
}

function openBrowser(url) {
  if (noOpen) return false;
  try {
    const child = spawn(process.env.ComSpec || 'cmd.exe', ['/c', 'start', '', url], {
      detached: true,
      stdio: 'ignore',
      windowsHide: true,
    });
    child.unref();
    return true;
  } catch {
    return false;
  }
}

if (!existsSync(path.join(appRoot, 'index.html'))) {
  console.error('找不到 app/index.html。请确认解压完整，或重新生成便携包。');
  process.exit(1);
}

let server = null;
for (let port = startPort; port < startPort + maxPortTries; port += 1) {
  try {
    server = await listen(port);
    break;
  } catch (error) {
    if (error.code !== 'EADDRINUSE') throw error;
  }
}
if (!server) server = await listen(0);

const address = server.address();
const port = typeof address === 'object' && address ? address.port : startPort;
const url = `http://127.0.0.1:${port}/`;
process.title = '古镜记：照妖录';
console.log('');
console.log('  古镜记：照妖录 · Windows 便携版');
console.log(`  游戏地址：${url}`);
console.log('');
console.log('  浏览器会自动打开；若没有打开，请手动复制上面的地址。');
console.log('  请保持此窗口开启。关闭此窗口或按 Ctrl+C 即可停止游戏。');
console.log('');
openBrowser(url);

server.on('error', (error) => {
  console.error('服务器错误：', error.message);
});
