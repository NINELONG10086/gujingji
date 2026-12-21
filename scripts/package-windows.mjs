import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * 生成 Windows 便携包：
 *   release/GujingGame-win64/
 *     app/                    构建后的游戏
 *     node.exe                随包的 Node 运行时
 *     server.mjs              本地静态服务器
 *     启动游戏.bat           双击入口
 *     使用说明.txt
 *     THIRD_PARTY_NOTICES.txt
 *   release/gujing-game-win64.zip
 *
 * 运行前先 `npm run build`；也可以直接 `npm run package:win`。
 */
if (process.platform !== 'win32') {
  console.error('这个打包脚本只面向 Windows。');
  process.exit(1);
}

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const releaseRoot = path.join(root, 'release');
const stage = path.join(releaseRoot, 'GujingGame-win64');
const zip = path.join(releaseRoot, 'gujing-game-win64.zip');
const appDir = path.join(stage, 'app');

if (!existsSync(path.join(dist, 'index.html'))) {
  console.error('没有找到 dist/index.html。请先运行 npm run build。');
  process.exit(1);
}

rmSync(stage, { recursive: true, force: true });
rmSync(zip, { force: true });
mkdirSync(stage, { recursive: true });
cpSync(dist, appDir, { recursive: true });

const copy = (source, target) => {
  const data = readFileSync(path.join(root, 'scripts', source));
  writeFileSync(path.join(stage, target), data);
};
copy('windows-server.mjs', 'server.mjs');
copy('windows-third-party-notices.txt', 'THIRD_PARTY_NOTICES.txt');
copy('windows-readme.txt', '使用说明.txt');

// 批处理使用 CRLF，且只含 ASCII，避免不同系统代码页带来的乱码。
const bat = readFileSync(path.join(root, 'scripts', 'windows-launch.bat'), 'utf8').replace(/\r?\n/g, '\r\n');
writeFileSync(path.join(stage, '启动游戏.bat'), bat, 'utf8');

// 直接随包携带当前打包脚本所运行的 Node 运行时。
const nodeBinary = process.execPath;
writeFileSync(path.join(stage, 'node.exe'), readFileSync(nodeBinary));

const powershell = process.env.SystemRoot
  ? path.join(process.env.SystemRoot, 'System32', 'WindowsPowerShell', 'v1.0', 'powershell.exe')
  : 'powershell.exe';
const quoted = (value) => `'${String(value).replace(/'/g, "''")}'`;
execFileSync(
  powershell,
  ['-NoProfile', '-NonInteractive', '-Command', `Compress-Archive -Path ${quoted(stage)} -DestinationPath ${quoted(zip)} -Force`],
  { stdio: 'inherit' },
);

const mb = (value) => (value / 1024 / 1024).toFixed(1);
console.log('');
console.log('Windows 便携包已生成：');
console.log(`  文件夹：${stage}`);
console.log(`  压缩包：${zip}`);
console.log(`  文件夹大小：${mb(statSync(path.join(stage, 'node.exe')).size)} MB（Node 运行时）+ 游戏文件`);
console.log(`  压缩包大小：${mb(statSync(zip).size)} MB`);
console.log('');
console.log('解压后双击“启动游戏.bat”即可。游戏只监听本机 127.0.0.1。');
