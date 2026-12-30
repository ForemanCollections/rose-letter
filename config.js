export const SUPABASE_URL = 'https://lxecssvcoovsrfkcsegx.supabase.co';
export const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_DdqX9vNMmVVDzmTRE9-vDw_nUf8JOcv';
export const MEDIA_BUCKET = 'greeting-media';
export const DEFAULT_AUDIO_URL = './default-audio.mp3';

export function getMediaUrl(path) {
  if (!path) return null;
  if (/^https?:\/\//i.test(path) || path.startsWith('data:')) return path;
  const clean = String(path).replace(/^\/+/, '');
  return `${SUPABASE_URL}/storage/v1/object/public/${MEDIA_BUCKET}/${clean}`;
}

export function hexToRgb01(hex, fallback = [0.93, 0.10, 0.40]) {
  if (typeof hex !== 'string') return fallback;
  const m = hex.trim().match(/^#?([0-9a-f]{6})$/i);
  if (!m) return fallback;
  const n = parseInt(m[1], 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export const SYMBOL_CHOICES = ['♡', '♥\uFE0E', '✿\uFE0E', '❀\uFE0E', '✦\uFE0E', '✨', '∞\uFE0E', '★'];

export const DEFAULT_THEME = {
  bgColor: '#030304',
  glowColor: '#ff2878',
  roseDeepColor: '#330112',
  roseLitColor: '#ed1a66',
  roseHiColor: '#ffb8d6',
  stemColor: '#0a7a4f',
  heartPrimaryColor: '#db0d26',
  heartAccentColor: '#75085c',
  accentColor: '#ff8fbd',
  loveTextColor: '#ffe3ef',
  loveFont: 'ui-monospace,Menlo,Consolas,monospace',
  loveSize: 19,
  letterPaperColor: '#ecd4a8',
  letterInkColor: '#4d0f24',
  letterFont: '"Snell Roundhand","Dancing Script",cursive,Georgia,serif',
  letterSize: 19,
  sealColor: '#74102a',
  coverPrompt: 'Tap to continue',
  signOffText: 'Yours,',
  blessingSubSymbol: '♡',
  photoSymbol: '♡',
  letterSymbol: '♥\uFE0E',
  enableHeartMode: true,
};

export const THEME_PRESETS = {
  crimson: { name: 'Crimson Rose', ...DEFAULT_THEME },
  violet: {
    name: 'Midnight Violet',
    bgColor: '#05030a',
    glowColor: '#9b4dff',
    roseDeepColor: '#1f0542',
    roseLitColor: '#9b4dff',
    roseHiColor: '#e2c4ff',
    stemColor: '#147a6b',
    heartPrimaryColor: '#b829ff',
    heartAccentColor: '#4c0d82',
    accentColor: '#cfa3ff',
    loveTextColor: '#f3e8ff',
    sealColor: '#4c147a',
  },
  amber: {
    name: 'Golden Amber',
    bgColor: '#070503',
    glowColor: '#ff9d2e',
    roseDeepColor: '#3b1502',
    roseLitColor: '#f57c1f',
    roseHiColor: '#ffe0a3',
    stemColor: '#3c7a26',
    heartPrimaryColor: '#e65100',
    heartAccentColor: '#7a1c08',
    accentColor: '#ffc266',
    loveTextColor: '#fff3db',
    sealColor: '#8c2d0f',
  },
  ice: {
    name: 'Ice Blue',
    bgColor: '#02060a',
    glowColor: '#2ec4ff',
    roseDeepColor: '#042342',
    roseLitColor: '#1fa2ff',
    roseHiColor: '#bfeaff',
    stemColor: '#148573',
    heartPrimaryColor: '#0088e6',
    heartAccentColor: '#0c3b75',
    accentColor: '#8cd8ff',
    loveTextColor: '#e6f7ff',
    sealColor: '#12467a',
  },
};

export const TEMPLATES = [
  {
    id: 'rose-heart',
    title: 'Love — Rose & Heart',
    badge: '3D Interactive',
    description: 'Blooming 3D rose, beating heart, floating photo cards & wax-sealed letter.',
    viewer: './view.html',
    features: { hasLetter: true, hasPhotos: true },
  },
  {
    id: 'bond-constellation',
    title: 'Bond — Digital Infinity',
    badge: '3D WebGL',
    description: 'Twin 3D orbiting stars woven by a glowing infinity ribbon & glass keepsake card.',
    viewer: './bond.html',
    features: { hasLetter: false, hasPhotos: true },
  },
  {
    id: 'firework-lanterns',
    title: 'Celebration — 3D Lanterns',
    badge: '3D Fireworks',
    description: 'Drifting 3D sky lanterns & tap-to-launch WebGL particle fireworks + wish card.',
    viewer: './lanterns.html',
    features: { hasLetter: false, hasPhotos: true },
  },
];

export function getTemplate(id) {
  return TEMPLATES.find((t) => t.id === id) || TEMPLATES[0];
}

export const DEFAULT_GREETING = {
  title: 'Happy New Year 2027',
  date_label: 'New Year 2027',
  love_messages: [
    'Happy New Year, love ♥\uFE0E',
    'Stay close to me ∞\uFE0E',
    'Peace and joy ✿\uFE0E',
    'Keep smiling ✦\uFE0E',
    'Bless your family ❀\uFE0E',
    'Dream big, my love ❀\uFE0E',
    'You are my blessing ♡\uFE0E',
    'Love fills our home ♥\uFE0E',
    'Still choosing you ∞\uFE0E',
    'Stay happy and well ♡\uFE0E',
  ],
  photos: [],
  audio_path: null,
  letter_salutation: 'My love,',
  letter_body:
    'every bloom here is for you. In this new year, I still choose you, today and always.',
  sender_name: 'Surya',
  seal_initial: 'S',
  theme: { ...DEFAULT_THEME },
};
