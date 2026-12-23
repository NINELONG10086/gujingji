import './style.css';
import './capture.css';
import { MenuScene } from './scenes/MenuScene.js';
import { LevelScene } from './scenes/LevelScene.js';
import { LEVELS, DEFAULT_LEVEL_ID, getLevelById } from './data/levels/index.js';
import { AudioSystem } from './systems/AudioSystem.js';
import { ProgressSystem } from './systems/ProgressSystem.js';
import { assetUrl } from './utils/assets.js';

/**
 * main.js
 * ------------------------------------------------------------------
 * 启动游戏、预载素材、在卷首与各回目之间切换。
 * 场景类只拿到一个固定的 sceneHost 容器，通过构造函数挂载。
 */
const app = document.querySelector('#app');
const audio = new AudioSystem();
const progress = new ProgressSystem({ levels: LEVELS });

let currentScene = null;
let sceneHost = null;
let curtain = null;
let swapping = false;
let selectedLevelId = progress.getFrontierLevel()?.id ?? DEFAULT_LEVEL_ID;

function bootMarkup() {
  return `
    <div class="boot" role="status" aria-label="正在研墨候镜">
      <span class="boot__seal" aria-hidden="true">镜</span>
      <span class="boot__line" aria-hidden="true"><i></i></span>
      <p class="boot__text">研墨 · 候镜</p>
    </div>
  `;
}

function setupShell() {
  sceneHost = document.createElement('div');
  sceneHost.className = 'scene-host';
  sceneHost.innerHTML = bootMarkup();

  curtain = document.createElement('div');
  curtain.className = 'veil-curtain';
  curtain.setAttribute('aria-hidden', 'true');
  curtain.innerHTML = '<span>镜</span>';

  app.replaceChildren(sceneHost, curtain);
}

function preloadImage(path) {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve(true);
    image.onerror = () => resolve(false);
    image.src = assetUrl(path);
  });
}

function preloadFont() {
  if (!document.fonts?.load) return Promise.resolve([]);
  return document.fonts.load('1em "Ma Shan Zheng"').catch(() => []);
}

function collectSceneSprites(scene) {
  const paths = [];
  for (const visitor of scene.visitors ?? []) {
    if (visitor.sprite?.normal) paths.push(visitor.sprite.normal);
    if (visitor.sprite?.awake) paths.push(visitor.sprite.awake);
  }
  for (const resident of scene.residents ?? []) {
    if (resident.sprite) paths.push(resident.sprite);
  }
  for (const spirit of scene.spirits ?? []) {
    if (spirit.sprite) paths.push(spirit.sprite);
  }
  return paths;
}

function collectLevelSprites(level) {
  const paths = [
    ...collectSceneSprites({
      visitors: level.encounter?.visitors,
      residents: level.residents,
      spirits: level.spirits,
    }),
  ];
  for (const scene of Object.values(level.scenes ?? {})) {
    paths.push(...collectSceneSprites(scene));
  }
  return paths;
}

async function boot() {
  setupShell();
  const startedAt = performance.now();
  const essentialImages = [
    ...new Set(
      LEVELS.flatMap((level) => [
        level.images.background,
        level.images.mirror,
        level.images.mirrorAwake,
        ...(level.ending?.mirror ? [level.ending.mirror] : []),
        ...Object.values(level.scenes ?? {})
          .map((scene) => scene.background)
          .filter(Boolean),
      ]),
    ),
  ];
  const sprites = [...new Set(LEVELS.flatMap(collectLevelSprites))];
  await Promise.all([...essentialImages.map(preloadImage), preloadFont()]);
  // 让启动画面至少停留一瞬，避免首屏闪烁
  const elapsed = performance.now() - startedAt;
  if (elapsed < 480) {
    await new Promise((resolve) => window.setTimeout(resolve, 480 - elapsed));
  }
  swapScene(() => createMenu(), { instant: true });
  // 人物与精怪贴图不阻塞卷首出现：菜单展示后再在后台预载
  sprites.forEach((path) => {
    preloadImage(path);
  });
}

function createMenu() {
  // 卷首与第一回共用同一首背景音乐
  audio.setMusicAsset(LEVELS[0]?.music);
  return new MenuScene({
    container: sceneHost,
    audio,
    levels: LEVELS,
    progress,
    initialLevelId: selectedLevelId,
    onStart: (level) => {
      selectedLevelId = level.id;
      showLevel(level);
    },
  });
}

function createLevel(level) {
  const nextLevel = progress.getNextLevel(level.id);
  audio.setMusicAsset(level.music);
  return new LevelScene({
    container: sceneHost,
    level,
    audio,
    nextLevel,
    onComplete: (completedLevel) => {
      progress.complete(completedLevel.id);
      const next = progress.getNextLevel(completedLevel.id);
      if (next) selectedLevelId = next.id;
    },
    onNext: (next) => {
      if (next && progress.isUnlocked(next.id)) showLevel(next);
    },
    onRestart: () => showLevel(level),
    onExit: () => showMenu(),
  });
}

function showMenu() {
  swapScene(() => createMenu());
}

function showLevel(level = getLevelById(selectedLevelId)) {
  selectedLevelId = level.id;
  swapScene(() => createLevel(level));
}

function swapScene(factory, { instant = false } = {}) {
  if (swapping) return;
  if (instant) {
    currentScene?.destroy();
    currentScene = factory();
    return;
  }

  swapping = true;
  curtain?.classList.add('is-closing');

  window.setTimeout(() => {
    try {
      currentScene?.destroy();
      currentScene = factory();
    } catch (error) {
      console.error('场景切换失败：', error);
    }
    // 等新场景完成一次布局后，再揭开墨幕；即使构建失败也不让墨幕卡住
    requestAnimationFrame(() => {
      curtain?.classList.remove('is-closing');
      swapping = false;
    });
  }, 360);
}

boot();
