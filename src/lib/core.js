import { zeroToOneDataByLang } from '../data/zeroToOne.js';
import wordAudioIndex from '../data/wordAudioIndex.json';

// --- LocalStorage Keys & Helpers ---
export const STORAGE_KEYS = {
  NOTEBOOK: 'dd_english_notebook_v1',
  PROGRESS: 'dd_english_progress_v1',
  API_KEY: 'dd_english_custom_apikey_v1',
  API_ENDPOINT: 'dd_custom_api_endpoint_v1',
  API_MODEL: 'dd_custom_api_model_v1',
  API_PROVIDER: 'dd_custom_api_provider_v1',
  LANG: 'dd_target_lang_v1'
};

export const loadFromStorage = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export const saveToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
};

// --- Language Configurations ---
export const LANGUAGE_CONFIG = {
  en: {
    code: 'en',
    speechLang: 'en-US',
    name: '英语',
    flag: '🇺🇸',
    title: 'English'
  },
  ja: {
    code: 'ja',
    speechLang: 'ja-JP',
    name: '日语',
    flag: '🇯🇵',
    title: '日本語'
  },
  es: {
    code: 'es',
    speechLang: 'es-ES',
    name: '西班牙语',
    flag: '🇪🇸',
    title: 'Español'
  },
  // 可选字段：natives 限制哪些母语能学（讲解没翻完时用），tabs 限制建设中的语言只显示部分页面
  pt: {
    code: 'pt',
    speechLang: 'pt-BR',
    name: '葡萄牙语',
    flag: '🇧🇷',
    title: 'Português'
  },
  // 德语：讲解目前只写了中文，所以只给中文母语开放（natives）
  de: {
    code: 'de',
    speechLang: 'de-DE',
    name: '德语',
    flag: '🇩🇪',
    title: 'Deutsch',
    natives: ['zh']
  }
};
/** 某个母语能不能学这门语言（没写 natives 的语言所有母语都能学） */
export const targetAllowed = (code, native) => {
  const c = LANGUAGE_CONFIG[code];
  return !!c && code !== native && (!c.natives || c.natives.includes(native));
};

let currentSpeechLang = 'en-US';
export const setSpeechLang = (lang) => {
  currentSpeechLang = lang;
};

// 英语 44 个音标单音 + 西语 rr。文件是 Azure Neural TTS 预生成的
// public/audio/ipa/*_isolation.mp3，不再从第三方仓库下载。

export const IPA_AUDIO_MAP = {
  // 12 单元音 (Monophthongs)
  '/iː/': 'iː_isolation.mp3',
  '/ɪ/': 'ɪ_isolation.mp3',
  '/e/': 'e_isolation.mp3',
  '/æ/': 'æ_isolation.mp3',
  '/ɜːr/': 'ɜː_isolation.mp3',
  '/ɜː/': 'ɜː_isolation.mp3',
  '/ər/': 'ɜː_isolation.mp3',
  '/er/': 'ɜː_isolation.mp3',
  '/ə/': 'ə_isolation.mp3',
  '/ʌ/': 'ʌ_isolation.mp3',
  '/ɑː/': 'ɑː_isolation.mp3',
  '/ɔː/': 'ɔː_isolation.mp3',
  '/ɒ/': 'ɒ_isolation.mp3',
  '/uː/': 'uː_isolation.mp3',
  '/ʊ/': 'ʊ_isolation.mp3',

  // 8 双元音 (Diphthongs)
  '/eɪ/': 'eɪ_isolation.mp3',
  '/aɪ/': 'aɪ_isolation.mp3',
  '/ɔɪ/': 'ɔɪ_isolation.mp3',
  '/aʊ/': 'aʊ_isolation.mp3',
  '/əʊ/': 'əʊ_isolation.mp3',
  '/oʊ/': 'əʊ_isolation.mp3',
  '/ɪər/': 'ɪə_isolation.mp3',
  '/ɪə/': 'ɪə_isolation.mp3',
  '/eər/': 'eə_isolation.mp3',
  '/eə/': 'eə_isolation.mp3',
  '/ʊər/': 'ʊə_isolation.mp3',
  '/ʊə/': 'ʊə_isolation.mp3',

  // 16 清浊成对辅音 (Paired Consonants)
  '/p/': 'p_isolation.mp3',
  '/b/': 'b_isolation.mp3',
  '/t/': 't_isolation.mp3',
  '/d/': 'd_isolation.mp3',
  '/k/': 'k_isolation.mp3',
  '/ɡ/': 'g_isolation.mp3',
  '/g/': 'g_isolation.mp3',
  '/f/': 'f_isolation.mp3',
  '/v/': 'v_isolation.mp3',
  '/θ/': 'θ_isolation.mp3',
  '/ð/': 'ð_isolation.mp3',
  '/s/': 's_isolation.mp3',
  '/z/': 'z_isolation.mp3',
  '/ʃ/': 'ʃ_isolation.mp3',
  '/ʒ/': 'ʒ_isolation.mp3',
  '/tʃ/': 'tʃ_isolation.mp3',
  '/dʒ/': 'dʒ_isolation.mp3',

  // 8 鼻音、舌侧音与半元音 (Nasals, Lateral, Approximants)
  '/m/': 'm_isolation.mp3',
  '/n/': 'n_isolation.mp3',
  '/ŋ/': 'ŋ_isolation.mp3',
  '/h/': 'h_isolation.mp3',
  '/l/': 'l_isolation.mp3',
  '/r/': 'r_isolation.mp3',
  '/w/': 'w_isolation.mp3',
  '/j/': 'j_isolation.mp3',

  // Spanish Trill (西语大舌颤音)
  'RR': 'rr_isolation.mp3',
  'RR rr': 'rr_isolation.mp3'
};

// 智能多端资源（图片、音频）路径解析器（完美适配 GitHub Pages 子路径部署、本地开发与独立域名）
export const resolveAssetUrl = (url) => {
  if (!url) return '';
  const str = String(url).trim();
  if (!str) return '';
  // 已经是网络完整协议、Blob 或 Data URI，直接使用
  if (/^(https?:|blob:|data:|\/\/)/i.test(str)) {
    return str;
  }

  // 剔除路径前置的 ./ 或 /，规范化为纯相对路径
  const cleanPath = str.replace(/^(\.\/|\/)+/, '');

  if (typeof window !== 'undefined') {
    // 动态嗅探部署根目录（例如 GitHub Pages 下为 /deconstruction-dozen/，本地为 /）
    const pathname = window.location.pathname || '/';
    const basePath = pathname.endsWith('/') ? pathname : pathname.slice(0, pathname.lastIndexOf('/') + 1);
    return `${window.location.origin}${basePath}${cleanPath}`;
  }

  const base = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.BASE_URL) || './';
  return `${base.replace(/\/+$/, '')}/${cleanPath}`;
};

export const resolveAudioUrl = resolveAssetUrl;

export const getIpaAudioUrl = (filename) => {
  return resolveAudioUrl(`audio/ipa/${filename}`);
};

// 预先建立日语全假名离线高清录音映射表（清音/浊音/拗音 85音全覆盖，杜绝浏览器合成静音）
export const KANA_AUDIO_MAP = (() => {
  const map = {};
  const jaCats = zeroToOneDataByLang?.ja?.phoneticCategories || [];
  jaCats.forEach((cat) => {
    cat.items.forEach((item, idx) => {
      const url = resolveAudioUrl(`audio/phonemes/ja/${cat.id}_${idx}.mp3`);
      if (item.sound) map[item.sound] = url;
      const chars = String(item.char || '')
        .split('/')
        .map((s) => s.replace(/（.*?）|\(.*?\)/g, '').trim())
        .filter(Boolean);
      chars.forEach((ch) => {
        map[ch] = url;
      });
    });
  });
  // 拗音：发音表里一行只有一条录音（「きゃ / きゅ / きょ」共用 きゃ），这里给 33 个拗音各配一条自己的录音，
  // 平假名和片假名都用（audio/phonemes/ja/yoon/kyu.mp3 等）
  const rows = { き: 'ky', し: 'sh', ち: 'ch', に: 'ny', ひ: 'hy', み: 'my', り: 'ry', ぎ: 'gy', じ: 'j', び: 'by', ぴ: 'py' };
  Object.entries(rows).forEach(([k, r]) => {
    [['ゃ', 'a'], ['ゅ', 'u'], ['ょ', 'o']].forEach(([small, v]) => {
      const url = resolveAudioUrl(`audio/phonemes/ja/yoon/${r}${v}.mp3`);
      const hira = k + small;
      map[hira] = url;
      map[hira.replace(/[ぁ-ゖ]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60))] = url;
    });
  });
  return map;
})();

// 音标单音与假名：优先播放本地文件（英语/西语 rr 为 Azure 单音，日语假名为原有音素录音）。
export const playPurePhoneme = (charKey, fallbackSoundText, lang = 'en-US', onEnd = null, fast = false, customAudioUrl = null) => {
  if (typeof window === 'undefined') {
    if (onEnd) onEnd();
    return;
  }
  try {
    stopAllAudio();

    const targetUrl = customAudioUrl || (lang.toLowerCase().startsWith('ja') || /[\u3040-\u309F\u30A0-\u30FF]/.test(String(charKey || ''))
      ? (KANA_AUDIO_MAP[String(charKey || '').trim()] || KANA_AUDIO_MAP[String(fallbackSoundText || '').trim()])
      : null);

    if (targetUrl) {
      const audio = new Audio(resolveAudioUrl(targetUrl));
      currentActiveAudio = audio;
      audio.playbackRate = 1.0;

      let finished = false;
      const finish = () => {
        if (!finished) {
          finished = true;
          if (currentActiveAudio === audio) currentActiveAudio = null;
          if (onEnd) onEnd();
        }
      };

      audio.onended = finish;
      audio.onerror = () => {
        finish();
        speakText(fallbackSoundText, 1.0, 1.0, onEnd, lang);
      };

      const playPromise = audio.play();
      if (playPromise && playPromise.catch) {
        playPromise.catch(() => {
          finish();
          speakText(fallbackSoundText, 1.0, 1.0, onEnd, lang);
        });
      }
      return;
    }

    const raw = String(charKey || '').trim();
    // 兼容 '/p/ 清'、'/p/'、'p' 等各种传入格式
    const cleanKey = raw.replace(/\s*[\(（].*$/, '').replace(/\s*(清|浊).*$/, '').trim();
    const slashKey = `/${cleanKey.replace(/^\/+|\/+$/g, '')}/`;
    const audioFile = IPA_AUDIO_MAP[raw] || IPA_AUDIO_MAP[cleanKey] || IPA_AUDIO_MAP[slashKey];

    if (audioFile) {
      const audioUrl = getIpaAudioUrl(audioFile);
      const audio = new Audio(audioUrl);
      currentActiveAudio = audio;

      // 按原速播放，不人为加速
      audio.playbackRate = 1.0;

      let finished = false;
      const finish = () => {
        if (!finished) {
          finished = true;
          if (currentActiveAudio === audio) currentActiveAudio = null;
          if (onEnd) onEnd();
        }
      };

      // 完整自然放完真人录音原声，杜绝任何提前强切导致的卡顿与爆音
      audio.onended = finish;
      audio.onerror = finish;

      const playPromise = audio.play();
      if (playPromise && playPromise.catch) {
        playPromise.catch(() => {
          speakText(fallbackSoundText, 1.0, 1.0, onEnd, lang);
        });
      }
      return;
    }

    speakText(fallbackSoundText, 1.0, 1.0, onEnd, lang);
  } catch {
    speakText(fallbackSoundText, 1.0, 1.0, onEnd, lang);
  }
};

// 与原先有道地址使用的清理规则一致：先在 '(' 或 '（' 处截断，再去掉 [.,!?;:"'~]。
export const cleanWordAudioKey = (word) =>
  String(word || '').split('(')[0].split('（')[0].replace(/[.,!?;:"'~]/g, '').trim();

// 单词发音只使用仓库内的文件：
// - 日语若命中 KANA_AUDIO_MAP（发音表里已有的假名/助词录音，这些没有另行生成），用那条；
// - en / ja / es 再查预生成索引 public/audio/words/<lang>/；
// - 没有文件则返回 null。不请求有道，也不把浏览器语音合成当作默认来源。
// reading：日语同一个写法有几种读音时（開く あく / ひらく），按读音取各自的录音（索引里是「词|读音」）
export const getWordAudioUrl = (word, langCode = 'en', reading = '') => {
  const clean = cleanWordAudioKey(word);
  if (!clean) return null;
  const shortLang = (langCode || 'en').split('-')[0].toLowerCase();
  if (shortLang === 'ja' && reading && wordAudioIndex.ja?.[`${clean}|${reading}`]) {
    return resolveAudioUrl(`audio/words/ja/${wordAudioIndex.ja[`${clean}|${reading}`]}`);
  }

  if (shortLang === 'ja' && KANA_AUDIO_MAP[clean]) {
    return KANA_AUDIO_MAP[clean];
  }

  if (!['en', 'ja', 'es', 'pt', 'de'].includes(shortLang)) return null;
  // 「rojo / roja」这种阴阳性写法没有单独的录音时，用斜杠前的那个词
  const file = wordAudioIndex[shortLang]?.[clean] || (clean.includes('/') ? wordAudioIndex[shortLang]?.[clean.split('/')[0].trim()] : null);
  if (!file) return null;
  return resolveAudioUrl(`audio/words/${shortLang}/${file}`);
};

// 播放预生成的单词录音。没有文件时不播放，并立刻调用 onEnd，方便连读继续。
export const speakWord = (word, rate = 1.0, pitch = 1.0, onEndCallback = null, langCode = null) => {
  const url = getWordAudioUrl(word, langCode);
  if (!url) {
    if (onEndCallback) onEndCallback();
    return false;
  }
  speakText(word, rate, pitch, onEndCallback, langCode, url);
  return true;
};

// --- Global Active Audio Player Reference (Prevents Audio Overlap) ---
let currentActiveAudio = null;
let activeUtterance = null; // 防垃圾回收关键引用

// 智能平滑视口居中滚动（避免连读时下一项贴在屏幕最底边缘或被悬浮窗遮挡）
export const scrollIntoViewComfortably = (el) => {
  if (!el) return;
  const rect = el.getBoundingClientRect();
  const windowHeight = window.innerHeight || document.documentElement.clientHeight;
  if (rect.top >= 80 && rect.bottom <= windowHeight - 140) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
};

// ---------- 拼读：先放「分音节慢读」录音，停一下，再放整词录音 ----------
// 分音节录音在 public/audio/spell/<语言>/（scripts/spell-audio.py 生成），是同一个声音一口气念的
// "ne, ce, si, to."，不是从整词里切出来的，所以听起来连贯。cuts 是音节之间停顿的位置（毫秒，
// src/data/spellCuts.json），用来高亮正在读的音节，也用来单独放某一个音节。
let spellCtx = null;
let spellRun = 0; // 每次开始拼读加 1，旧的拼读看到编号变了就停
const spellBuffers = new Map();
const spellSources = new Set();
const stopSpell = () => {
  spellRun += 1;
  spellSources.forEach((src) => {
    try {
      src.stop();
    } catch {}
  });
  spellSources.clear();
};
const loadBuffer = async (url) => {
  const full = resolveAudioUrl(url);
  if (!spellBuffers.has(full)) {
    const data = await (await fetch(full)).arrayBuffer();
    spellBuffers.set(full, await spellCtx.decodeAudioData(data));
  }
  return spellBuffers.get(full);
};
const playBuffer = (buf, from = 0, to = buf.duration) =>
  new Promise((resolve) => {
    const src = spellCtx.createBufferSource();
    const gain = spellCtx.createGain();
    src.buffer = buf;
    src.connect(gain).connect(spellCtx.destination);
    const t0 = spellCtx.currentTime + 0.02;
    const dur = Math.max(0.05, to - from);
    // 两头各淡入淡出 10 毫秒，不会有「咔」的声音
    gain.gain.setValueAtTime(0, t0);
    gain.gain.linearRampToValueAtTime(1, t0 + 0.01);
    gain.gain.setValueAtTime(1, t0 + dur - 0.01);
    gain.gain.linearRampToValueAtTime(0, t0 + dur);
    src.onended = () => {
      spellSources.delete(src);
      resolve();
    };
    spellSources.add(src);
    src.start(t0, from, dur);
  });
/**
 * spellUrl：分音节录音（没有就传 null，只放整词）；cuts：音节停顿位置；wordUrl：整词录音。
 * only：只放第几个音节。onSegment(i)：开始读第 i 个音节；-1 表示在读整词。
 */
/**
 * 英语拼读：整词放慢读一遍（音调不变），按 cuts 依次高亮音节，停一下再正常读一遍。
 * 英语不分开念，是因为弱读音节单独念出来一定走样。only：只放第几个音节（慢速）。
 */
export const playSlowWord = async (wordUrl, cuts, { rate = 0.6, only = null, pause = 450, onSegment, onDone } = {}) => {
  stopAllAudio();
  const run = spellRun;
  const alive = () => run === spellRun;
  const timers = [];
  const playEl = (from, to, r) =>
    new Promise((resolve) => {
      const a = new Audio(resolveAudioUrl(wordUrl));
      a.preservesPitch = true;
      a.mozPreservesPitch = true;
      a.webkitPreservesPitch = true;
      a.playbackRate = r;
      currentActiveAudio = a;
      let stopT = null;
      const end = () => {
        clearTimeout(stopT);
        a.pause();
        resolve();
      };
      a.onended = end;
      a.onerror = end;
      a.onpause = () => resolve();
      const start = () => {
        if (!alive()) return end();
        a.currentTime = from;
        a.play().catch(end);
        if (to !== null) stopT = setTimeout(end, ((to - from) / r) * 1000);
      };
      if (a.readyState >= 1) start();
      else a.onloadedmetadata = start;
    });
  try {
    if (only !== null && cuts) {
      await playEl(cuts[only] / 1000, cuts[only + 1] / 1000, rate);
      return;
    }
    if (cuts && onSegment) cuts.slice(0, -1).forEach((c, i) => timers.push(setTimeout(() => alive() && onSegment(i), Math.max(0, (c - cuts[0]) / rate))));
    await playEl(cuts ? cuts[0] / 1000 : 0, null, rate);
    timers.forEach(clearTimeout);
    if (!alive()) return;
    await new Promise((r) => setTimeout(r, pause));
    if (!alive()) return;
    if (onSegment) onSegment(-1);
    await playEl(0, null, 1);
  } catch {
    // 放不了就算了
  } finally {
    timers.forEach(clearTimeout);
    if (alive() && onDone) onDone();
  }
};

export const playSpell = async (spellUrl, cuts, wordUrl, { only = null, pause = 500, onSegment, onDone } = {}) => {
  stopAllAudio();
  const run = spellRun;
  const alive = () => run === spellRun;
  const timers = [];
  try {
    spellCtx = spellCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (spellCtx.state === 'suspended') await spellCtx.resume();
    const spell = spellUrl ? await loadBuffer(spellUrl) : null;
    if (!alive()) return;
    if (only !== null) {
      if (spell && cuts) await playBuffer(spell, cuts[only] / 1000, cuts[only + 1] / 1000);
      return;
    }
    if (spell) {
      // 整条连着放，按停顿的位置切换高亮
      if (cuts && onSegment) cuts.slice(0, -1).forEach((c, i) => timers.push(setTimeout(() => alive() && onSegment(i), Math.max(0, c - cuts[0]))));
      await playBuffer(spell, cuts ? cuts[0] / 1000 : 0, cuts ? cuts[cuts.length - 1] / 1000 + 0.05 : spell.duration);
      if (!alive()) return;
      await new Promise((r) => setTimeout(r, pause));
    }
    const word = wordUrl ? await loadBuffer(wordUrl) : null;
    if (!alive()) return;
    if (onSegment) onSegment(-1);
    if (word) await playBuffer(word);
  } catch {
    // 录音放不了就算了
  } finally {
    timers.forEach(clearTimeout);
    if (alive() && onDone) onDone();
  }
};

export const stopAllAudio = () => {
  if (typeof window === 'undefined') return;
  stopSpell();
  if (currentActiveAudio) {
    currentActiveAudio.pause();
    currentActiveAudio.currentTime = 0;
    currentActiveAudio = null;
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  activeUtterance = null;
  if (typeof window !== 'undefined') window._dd_active_utterance = null;
};

// --- Web Speech TTS Voice Cache & Multilingual Voice Detection (Offline Backup) ---
let cachedVoices = [];
const refreshVoices = () => {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    cachedVoices = window.speechSynthesis.getVoices() || [];
  }
};

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  refreshVoices();
  window.speechSynthesis.onvoiceschanged = refreshVoices;
}

// 智能语言检测：确保日语句子永不被英文发音人静音，西语句子永不被乱读
export const detectLang = (text, fallbackLang = 'en-US') => {
  const str = String(text || '');
  // 日语假名或中日标点
  if (/[\u3040-\u309F\u30A0-\u30FF]/.test(str)) {
    return 'ja-JP';
  }
  // 葡语：学葡语时一律按葡语读（葡语也有 á é ó，不能当成西语）；ã õ ç 只有葡语有
  // 德语：学德语时一律按德语读；ä ö ü ß 只有德语有
  if ((fallbackLang && fallbackLang.toLowerCase().startsWith('de')) || /[äöüßÄÖÜ]/.test(str)) {
    return 'de-DE';
  }
  if ((fallbackLang && fallbackLang.toLowerCase().startsWith('pt')) || /[ãõçÃÕÇ]/.test(str)) {
    return 'pt-BR';
  }
  // 西班牙特色重音与标点符号
  if (/[áéíóúÁÉÍÓÚñÑ¿¡]/.test(str)) {
    return 'es-ES';
  }
  if (fallbackLang && fallbackLang.toLowerCase().startsWith('ja')) return 'ja-JP';
  if (fallbackLang && fallbackLang.toLowerCase().startsWith('es')) return 'es-ES';
  return fallbackLang || 'en-US';
};

export const getBestVoiceForLang = (langCode) => {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices() || cachedVoices;
  if (voices.length) cachedVoices = voices;
  if (!cachedVoices.length) return null;

  const target = (langCode || currentSpeechLang || 'en-US').toLowerCase();
  const short = target.split('-')[0];

  // 匹配对应语言大类的所有发音人 (es, ja, en)
  const matches = cachedVoices.filter((v) => {
    const vLang = (v.lang || '').toLowerCase().replace('_', '-');
    return vLang.startsWith(short);
  });
  if (!matches.length) return null;

  // 新一代神经网络声音听起来最自然，有就优先用：Edge 的「… Online (Natural)」、苹果的「高级 / 增强」声音、Chrome 的 Google 声音
  // 先在完全对应的地区里找（pt-BR 不选葡萄牙的声音），再放宽到同一种语言
  const exact = matches.filter((v) => (v.lang || '').toLowerCase().replace('_', '-') === target);
  const findNeural = (list) =>
    list.find((v) => /natural|online/i.test(v.name)) || list.find((v) => /premium|enhanced|siri/i.test(v.name)) || list.find((v) => /google/i.test(v.name));
  const neural = findNeural(exact) || findNeural(matches);
  if (neural) return neural;

  // 西班牙语：优先选择发音清晰纯正、通用/美洲标准发音（无含糊或强烈 Ceceo 咬舌），支持 Paulina / Google / Mónica / Helena / Jorge
  if (short === 'es') {
    const preferred =
      matches.find((v) => /paulina/i.test(v.name)) ||
      matches.find((v) => /google.*es/i.test(v.name)) ||
      matches.find((v) => /mónica|monica/i.test(v.name)) ||
      matches.find((v) => /helena|sabina|laura|jorge/i.test(v.name));
    if (preferred) return preferred;
  }

  // 日语：优先选择 Kyoko, Google 日本語, Otoya
  if (short === 'ja') {
    const preferred =
      matches.find((v) => /kyoko/i.test(v.name)) ||
      matches.find((v) => /google.*ja/i.test(v.name)) ||
      matches.find((v) => /otoya|ayumi|haruka|ichiro/i.test(v.name));
    if (preferred) return preferred;
  }

  // 英语：优先选择 Samantha, Google US English, Alex, Victoria, David
  if (short === 'en') {
    const preferred =
      matches.find((v) => /samantha/i.test(v.name)) ||
      matches.find((v) => /google.*en/i.test(v.name)) ||
      matches.find((v) => /alex|victoria|david|jenny/i.test(v.name));
    if (preferred) return preferred;
  }

  // 默认返回带 natural / premium 的，或第一个匹配发音人
  return matches.find((v) => /natural|premium|enhanced/i.test(v.name)) || matches[0];
};

// 本地离线合成核心（彻底解决 Chrome/Safari 连续 cancel() 导致的死锁静音与 GC 回收 bug）
const speakViaLocalSpeechSynthesis = (cleanText, rate = 0.95, pitch = 1.0, onEndCallback = null, langCode = null) => {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    if (onEndCallback) onEndCallback();
    return;
  }

  const targetLangCode = detectLang(cleanText, langCode || currentSpeechLang);
  const bestVoice = getBestVoiceForLang(targetLangCode);

  const doSpeak = () => {
    try {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }

      const utterance = new SpeechSynthesisUtterance(cleanText);
      activeUtterance = utterance;
      if (typeof window !== 'undefined') window._dd_active_utterance = utterance;

      if (bestVoice) {
        utterance.voice = bestVoice;
        utterance.lang = bestVoice.lang;
      } else {
        utterance.lang = targetLangCode;
      }

      utterance.rate = Math.max(0.4, Math.min(rate, 1.5));
      utterance.pitch = Math.max(0.5, Math.min(pitch, 1.5));

      let done = false;
      const finish = () => {
        if (!done) {
          done = true;
          activeUtterance = null;
          if (typeof window !== 'undefined' && window._dd_active_utterance === utterance) {
            window._dd_active_utterance = null;
          }
          if (onEndCallback) onEndCallback();
        }
      };

      utterance.onend = finish;
      utterance.onerror = finish;

      window.speechSynthesis.speak(utterance);
    } catch {
      if (onEndCallback) onEndCallback();
    }
  };

  // Chromium 关键修复：如果当前正在播放，cancel 之后必须给浏览器音频管线 25ms 恢复时间，杜绝静音吃字
  if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
    window.speechSynthesis.cancel();
    setTimeout(doSpeak, 25);
  } else {
    doSpeak();
  }
};

// --- Instant 0-Latency High-Fidelity Speech Engine ---
export const speakText = (text, rate = 1.0, pitch = 1.0, onEndCallback = null, langCode = null, audioUrl = null) => {
  if (typeof window === 'undefined') {
    if (onEndCallback) onEndCallback();
    return;
  }

  // 停止正在播放的 HTML5 独立音频
  if (currentActiveAudio) {
    try {
      currentActiveAudio.pause();
      currentActiveAudio.currentTime = 0;
    } catch (e) {}
    currentActiveAudio = null;
  }

  let cleanText = String(text || '').replace(/\(.*?\)|（.*?）/g, '').trim();
  if (!cleanText && !audioUrl) {
    if (onEndCallback) onEndCallback();
    return;
  }

  const targetLang = detectLang(cleanText, langCode || currentSpeechLang);

  // 日语连贯朗读优化：剔除假名之间因展示需要添加的空格，还原原生流畅语流
  if (targetLang === 'ja-JP' && cleanText) {
    cleanText = cleanText.replace(/([\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF])\s+([\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF])/g, '$1$2');
  }

  // 西班牙语标准语速微调
  let finalRate = rate;
  if (targetLang === 'es-ES' && rate === 1.0) {
    finalRate = 0.92;
  }

  // 若未传入音频且命中日语假名单音，自动采用对应离线录音
  let effectiveAudioUrl = audioUrl;
  if (!effectiveAudioUrl && targetLang === 'ja-JP' && KANA_AUDIO_MAP[cleanText]) {
    effectiveAudioUrl = KANA_AUDIO_MAP[cleanText];
  }

  // 若传入预生成的高清神经网络主播音频，优先使用 HTML5 Audio 极速原声秒播（真实主播原声，iOS 兼容最佳）
  if (effectiveAudioUrl) {
    const normalizedUrl = resolveAudioUrl(effectiveAudioUrl);
    const audio = new Audio(normalizedUrl);
    currentActiveAudio = audio;

    if (rate && rate !== 1.0) {
      audio.playbackRate = Math.max(0.4, Math.min(rate, 2.0));
    }

    let hasFallback = false;
    const fallbackToTTS = () => {
      if (hasFallback) return;
      hasFallback = true;
      if (currentActiveAudio === audio) currentActiveAudio = null;
      speakViaLocalSpeechSynthesis(cleanText, finalRate, pitch, onEndCallback, targetLang);
    };

    audio.onended = () => {
      if (currentActiveAudio === audio) currentActiveAudio = null;
      if (onEndCallback) onEndCallback();
    };

    audio.onerror = () => {
      fallbackToTTS();
    };

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        fallbackToTTS();
      });
    }
    return;
  }

  // 毫秒级极速直出 (0ms 延迟，直接调用设备原生绑定的母语发音人，杜绝任何外部网络卡顿)
  speakViaLocalSpeechSynthesis(cleanText, finalRate, pitch, onEndCallback, targetLang);
};

// --- Multi-Provider AI Helper (Supports OpenAI-Compatible Protocols & Google Gemini) ---
export const callAI = async (prompt, systemInstruction = '', responseSchema = null) => {
  const customKey = loadFromStorage(STORAGE_KEYS.API_KEY, '').trim();
  if (!customKey) {
    console.warn('API Key 未配置，跳过请求');
    return null;
  }

  const provider = loadFromStorage(STORAGE_KEYS.API_PROVIDER, 'openai');
  const endpoint = loadFromStorage(STORAGE_KEYS.API_ENDPOINT, 'https://api.openai.com/v1').replace(/\/+$/, '');
  const model = loadFromStorage(STORAGE_KEYS.API_MODEL, provider === 'gemini' ? 'gemini-2.0-flash' : 'gpt-4o-mini');

  const delays = [1000, 2000, 4000];

  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      if (provider === 'gemini') {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${customKey}`;
        const payload = {
          contents: [{ parts: [{ text: prompt }] }],
          systemInstruction: systemInstruction ? { parts: [{ text: systemInstruction }] } : undefined,
          generationConfig: responseSchema
            ? {
                responseMimeType: 'application/json',
                responseSchema
              }
            : undefined
        };
        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        return data?.candidates?.[0]?.content?.parts?.[0]?.text || null;
      } else {
        // OpenAI-Compatible Protocol (DeepSeek, OpenAI, Groq, Ollama, SiliconFlow, OneAPI)
        const url = `${endpoint}/chat/completions`;
        const messages = [];
        let sysMsg = systemInstruction || '';
        if (responseSchema) {
          sysMsg += (sysMsg ? '\n\n' : '') +
            '【输出格式规范】你必须且只能返回符合以下 JSON 结构的合法 JSON 字符串，请不要附加任何 markdown 格式以外的多余文字：\n' +
            JSON.stringify(responseSchema);
        }
        if (sysMsg) {
          messages.push({ role: 'system', content: sysMsg });
        }
        messages.push({ role: 'user', content: prompt });

        const body = {
          model,
          messages,
          temperature: 0.3
        };
        if (responseSchema) {
          body.response_format = { type: 'json_object' };
        }

        const response = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${customKey}`
          },
          body: JSON.stringify(body)
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        const content = data?.choices?.[0]?.message?.content || null;
        return content;
      }
    } catch (err) {
      if (attempt === delays.length) {
        console.error('callAI 请求最终失败:', err);
        return null;
      }
      await new Promise((r) => setTimeout(r, delays[attempt]));
    }
  }
  return null;
};

// 保持向下兼容
export const callGemini = callAI;

// --- Test API Connection Helper ---
export const testApiConnection = async ({ provider, endpoint, model, apiKey }) => {
  if (!apiKey) return { ok: false, error: '请输入 API Key' };
  try {
    if (provider === 'gemini') {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model || 'gemini-2.0-flash'}:generateContent?key=${apiKey}`;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: 'ping' }] }] })
      });
      if (!res.ok) {
        const text = await res.text();
        return { ok: false, error: `HTTP ${res.status}: ${text.slice(0, 100)}` };
      }
      return { ok: true };
    } else {
      const cleanEndpoint = (endpoint || 'https://api.openai.com/v1').replace(/\/+$/, '');
      const url = `${cleanEndpoint}/chat/completions`;
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: model || 'gpt-4o-mini',
          messages: [{ role: 'user', content: 'ping' }],
          max_tokens: 5
        })
      });
      if (!res.ok) {
        const text = await res.text();
        return { ok: false, error: `HTTP ${res.status}: ${text.slice(0, 100)}` };
      }
      return { ok: true };
    }
  } catch (err) {
    return { ok: false, error: err.message || '网络连接失败' };
  }
};
