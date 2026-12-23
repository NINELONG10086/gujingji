import { assetUrl } from '../utils/assets.js';

/**
 * AudioSystem
 * ------------------------------------------------------------------
 * 声音分两层：
 * - 背景音乐：按回目加载对应 `assets/audio/*.mp3`，循环播放，首次用户手势后淡入；
 * - 交互音效：以 Web Audio API 合成点击、得线索、古镜共鸣、错选与通关余韵。
 * 所有播放都在用户手势之后启动，避免浏览器自动播放限制。
 */
const DEFAULT_MUSIC_ASSET = 'assets/audio/songshan-hall.mp3';
const DEFAULT_MUSIC_VOLUME = 0.65;
const DEFAULT_SFX_VOLUME = 0.9;
const MUSIC_VOLUME_KEY = 'gujing-music-volume';
const SFX_VOLUME_KEY = 'gujing-sfx-volume';

function clampVolume(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return 0;
  return Math.min(1, Math.max(0, number));
}

export class AudioSystem {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.noiseBuffer = null;
    this.music = null;
    this.musicAsset = DEFAULT_MUSIC_ASSET;
    this.musicStarted = false;
    this.musicUnavailable = false;
    this.musicFadeTimer = 0;
    this.musicVolume = this.readVolume(MUSIC_VOLUME_KEY, DEFAULT_MUSIC_VOLUME);
    this.sfxVolume = this.readVolume(SFX_VOLUME_KEY, DEFAULT_SFX_VOLUME);
    this.muted = this.readMutedPreference();
  }

  readMutedPreference() {
    try {
      return window.localStorage.getItem('gujing-muted') === '1';
    } catch {
      return false;
    }
  }

  saveMutedPreference() {
    try {
      window.localStorage.setItem('gujing-muted', this.muted ? '1' : '0');
    } catch {
      /* localStorage 不可用时忽略 */
    }
  }

  readVolume(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === null) return fallback;
      const percent = Number(raw);
      if (!Number.isFinite(percent)) return fallback;
      return clampVolume(percent / 100);
    } catch {
      return fallback;
    }
  }

  writeVolume(key, value) {
    try {
      window.localStorage.setItem(key, String(Math.round(clampVolume(value) * 100)));
    } catch {
      /* localStorage 不可用时忽略 */
    }
  }

  supportsAudio() {
    return typeof window !== 'undefined' && Boolean(window.AudioContext || window.webkitAudioContext);
  }

  ensure() {
    if (!this.supportsAudio()) return null;

    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioContextClass();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : this.sfxVolume;
      this.master.connect(this.ctx.destination);

      // 2 秒白噪声循环，用作音效的噪声层
      const length = Math.floor(this.ctx.sampleRate * 2);
      this.noiseBuffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
      const channel = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < length; i += 1) {
        channel[i] = Math.random() * 2 - 1;
      }
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    return this.ctx;
  }

  applyMasterGain() {
    if (!this.ctx || !this.master) return;
    this.master.gain.cancelScheduledValues(this.ctx.currentTime);
    this.master.gain.setTargetAtTime(
      this.muted ? 0 : this.sfxVolume,
      this.ctx.currentTime,
      0.05,
    );
  }

  setMuted(nextMuted) {
    this.muted = Boolean(nextMuted);
    this.saveMutedPreference();
    this.applyMasterGain();
    if (this.music) this.music.muted = this.muted;
    return this.muted;
  }

  toggleMuted() {
    return this.setMuted(!this.muted);
  }

  /** 调节背景音乐音量（0–1），静音时拖动会顺便恢复声音 */
  setMusicVolume(nextVolume) {
    const next = clampVolume(nextVolume);
    this.musicVolume = next;
    this.writeVolume(MUSIC_VOLUME_KEY, next);

    if (this.muted && next > 0.001) {
      this.muted = false;
      this.saveMutedPreference();
      this.applyMasterGain();
    }

    if (this.music) {
      window.clearInterval(this.musicFadeTimer);
      this.musicFadeTimer = 0;
      this.music.muted = this.muted;
      this.music.volume = next;
    }

    return this.musicVolume;
  }

  /** 调节合成音效音量（0–1），静音时拖动会顺便恢复声音 */
  setSfxVolume(nextVolume) {
    const next = clampVolume(nextVolume);
    this.sfxVolume = next;
    this.writeVolume(SFX_VOLUME_KEY, next);

    if (this.muted && next > 0.001) {
      this.muted = false;
      this.saveMutedPreference();
    }

    this.ensure();
    this.applyMasterGain();
    return this.sfxVolume;
  }

  /**
   * 切换当前回目的背景音乐。
   * 卷首使用第一回的曲目；若音乐已经由用户手势启动，切曲后立即淡入新曲。
   */
  setMusicAsset(asset) {
    const nextAsset = asset || DEFAULT_MUSIC_ASSET;
    if (nextAsset === this.musicAsset) return this.musicAsset;

    const wasStarted = this.musicStarted;
    window.clearInterval(this.musicFadeTimer);
    this.musicFadeTimer = 0;
    if (this.music) {
      this.music.pause();
      this.music = null;
    }

    this.musicAsset = nextAsset;
    this.musicStarted = false;
    this.musicUnavailable = false;
    if (wasStarted) this.startMusic();
    return this.musicAsset;
  }

  ensureMusic() {
    if (this.music || this.musicUnavailable) return this.music;
    if (typeof Audio === 'undefined') return null;

    const music = new Audio(assetUrl(this.musicAsset || DEFAULT_MUSIC_ASSET));
    music.loop = true;
    music.preload = 'auto';
    music.volume = 0;
    music.muted = this.muted;
    music.addEventListener('error', () => {
      this.musicUnavailable = true;
    });

    this.music = music;
    return music;
  }

  /** 首次用户手势后启动背景音乐，已播放时只负责恢复 / 保持循环 */
  startMusic() {
    const music = this.ensureMusic();
    if (!music) return;

    const firstStart = !this.musicStarted;
    this.musicStarted = true;
    music.muted = this.muted;

    if (firstStart) {
      music.currentTime = 0;
      this.fadeMusicIn();
    }

    const playPromise = music.play();
    if (playPromise?.catch) {
      playPromise.catch(() => {
        // 浏览器仍不放行时，等下一次用户手势再尝试
        if (music.paused) {
          this.musicStarted = false;
          window.clearInterval(this.musicFadeTimer);
          this.musicFadeTimer = 0;
          music.volume = 0;
        }
      });
    }
  }

  fadeMusicIn(duration = 1800) {
    window.clearInterval(this.musicFadeTimer);
    if (!this.music) return;

    const target = this.musicVolume;
    const startedAt = performance.now();
    this.music.volume = 0;

    this.musicFadeTimer = window.setInterval(() => {
      if (!this.music) return;
      const progress = Math.min(1, (performance.now() - startedAt) / duration);
      const eased = 1 - (1 - progress) ** 2;
      this.music.volume = Math.min(1, target * eased);
      if (progress >= 1) {
        window.clearInterval(this.musicFadeTimer);
        this.musicFadeTimer = 0;
      }
    }, 50);
  }

  tone({ freq, endFreq, type = 'sine', start = 0, duration = 0.4, gain = 0.04 }) {
    const ctx = this.ensure();
    if (!ctx || !ctx.currentTime) return;
    const when = ctx.currentTime + start;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, when);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), when + duration);
    }
    amp.gain.setValueAtTime(0.0001, when);
    amp.gain.exponentialRampToValueAtTime(gain, when + 0.025);
    amp.gain.exponentialRampToValueAtTime(0.0001, when + duration);
    osc.connect(amp);
    amp.connect(this.master);
    osc.start(when);
    osc.stop(when + duration + 0.05);
  }

  noise({
    start = 0,
    duration = 0.25,
    gain = 0.025,
    filterType = 'bandpass',
    freq = 1200,
    endFreq,
    q = 0.8,
  }) {
    const ctx = this.ensure();
    if (!ctx || !this.noiseBuffer) return;
    const when = ctx.currentTime + start;
    const source = ctx.createBufferSource();
    source.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(freq, when);
    if (endFreq) {
      filter.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), when + duration);
    }
    filter.Q.value = q;
    const amp = ctx.createGain();
    amp.gain.setValueAtTime(0.0001, when);
    amp.gain.exponentialRampToValueAtTime(gain, when + 0.03);
    amp.gain.exponentialRampToValueAtTime(0.0001, when + duration);
    source.connect(filter);
    filter.connect(amp);
    amp.connect(this.master);
    source.start(when, Math.random() * 1.2);
    source.stop(when + duration + 0.05);
  }

  /* ---------------------------- 交互音 ---------------------------- */

  click() {
    if (this.muted) return;
    this.tone({ freq: 310, endFreq: 190, type: 'triangle', duration: 0.075, gain: 0.035 });
    this.noise({ duration: 0.045, gain: 0.012, freq: 1800, q: 1.1 });
  }

  select() {
    if (this.muted) return;
    this.tone({ freq: 460, endFreq: 560, type: 'sine', duration: 0.11, gain: 0.025 });
  }

  /** 守宫拼图：图块贴着棋盘的木/石质感滑动声。 */
  tileMove() {
    if (this.muted) return;
    this.tone({ freq: 205, endFreq: 148, type: 'triangle', duration: 0.13, gain: 0.02 });
    this.noise({
      duration: 0.15,
      gain: 0.018,
      filterType: 'bandpass',
      freq: 760,
      endFreq: 1420,
      q: 0.78,
    });
  }

  /** 守宫拼图：一块图终于滑进自己的位置时的轻响。 */
  tileCorrect() {
    if (this.muted) return;
    this.tone({ freq: 587.33, type: 'sine', duration: 0.24, gain: 0.017 });
    this.tone({ freq: 880, type: 'sine', start: 0.055, duration: 0.24, gain: 0.011 });
  }

  deny() {
    if (this.muted) return;
    this.tone({ freq: 150, endFreq: 110, type: 'triangle', duration: 0.2, gain: 0.035 });
  }

  clue({ mirror = false } = {}) {
    if (this.muted) return;
    if (mirror) {
      this.tone({ freq: 523.25, type: 'sine', duration: 0.9, gain: 0.034 });
      this.tone({ freq: 783.99, type: 'sine', start: 0.09, duration: 0.85, gain: 0.026 });
      this.tone({ freq: 1174.66, type: 'sine', start: 0.2, duration: 0.7, gain: 0.014 });
      this.noise({ start: 0.02, duration: 0.7, gain: 0.01, freq: 2400, endFreq: 1200, q: 0.6 });
    } else {
      this.tone({ freq: 587.33, type: 'sine', duration: 0.55, gain: 0.032 });
      this.tone({ freq: 880, type: 'sine', start: 0.1, duration: 0.5, gain: 0.022 });
    }
  }

  mirror({ active }) {
    if (this.muted) return;
    if (active) {
      this.tone({ freq: 138, endFreq: 72, type: 'sine', duration: 0.95, gain: 0.075 });
      this.tone({ freq: 276, endFreq: 146, type: 'triangle', start: 0.02, duration: 0.7, gain: 0.022 });
      this.noise({ start: 0.03, duration: 0.85, gain: 0.02, freq: 900, endFreq: 2600, q: 0.7 });
    } else {
      this.tone({ freq: 90, endFreq: 128, type: 'sine', duration: 0.5, gain: 0.045 });
      this.noise({ start: 0.02, duration: 0.45, gain: 0.012, freq: 2100, endFreq: 800, q: 0.8 });
    }
  }

  wrong() {
    if (this.muted) return;
    this.tone({ freq: 132, endFreq: 88, type: 'triangle', duration: 0.38, gain: 0.06 });
    this.tone({ freq: 196, endFreq: 130, type: 'sine', start: 0.02, duration: 0.3, gain: 0.022 });
    this.noise({ duration: 0.18, gain: 0.02, filterType: 'lowpass', freq: 260, q: 0.5 });
  }

  success() {
    if (this.muted) return;
    const chord = [
      { freq: 220, start: 0, duration: 2.2, gain: 0.04 },
      { freq: 329.63, start: 0.1, duration: 2.0, gain: 0.03 },
      { freq: 440, start: 0.22, duration: 1.9, gain: 0.026 },
      { freq: 659.25, start: 0.36, duration: 1.6, gain: 0.018 },
    ];
    chord.forEach((note) => this.tone({ ...note, type: 'sine' }));
    this.noise({ start: 0.05, duration: 1.8, gain: 0.012, filterType: 'bandpass', freq: 1600, endFreq: 3200, q: 0.5 });
  }

  event() {
    if (this.muted) return;
    this.tone({ freq: 196, type: 'sine', duration: 1.6, gain: 0.04 });
    this.tone({ freq: 293.66, type: 'sine', start: 0.12, duration: 1.4, gain: 0.024 });
    this.noise({ start: 0.05, duration: 1.2, gain: 0.01, freq: 700, endFreq: 1600, q: 0.6 });
  }
}

export default AudioSystem;
