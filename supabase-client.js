import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.1';

export const SUPABASE_URL = 'https://lxecssvcoovsrfkcsegx.supabase.co';
export const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_DdqX9vNMmVVDzmTRE9-vDw_nUf8JOcv';
export const MEDIA_BUCKET = 'greeting-media';

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

export function getMediaUrl(path) {
  if (!path) return null;
  if (/^https?:\/\//i.test(path) || path.startsWith('data:')) return path;
  const { data } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path);
  return data?.publicUrl || null;
}

export function generateSlug(len = 8) {
  const chars = 'abcdefghijkmnpqrstuvwxyz23456789';
  const bytes = new Uint8Array(len);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => chars[b % chars.length]).join('');
}

export function hexToRgb01(hex, fallback = [0.93, 0.10, 0.40]) {
  if (typeof hex !== 'string') return fallback;
  const m = hex.trim().match(/^#?([0-9a-f]{6})$/i);
  if (!m) return fallback;
  const n = parseInt(m[1], 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export async function compressImage(file, maxDim = 1280, quality = 0.84) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxDim / Math.max(bitmap.width, bitmap.height));
  const w = Math.max(1, Math.round(bitmap.width * scale));
  const h = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(bitmap, 0, 0, w, h);
  bitmap.close();
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error('Image compression failed'))),
      'image/jpeg',
      quality
    );
  });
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
  crimson: {
    name: 'Crimson Rose',
    ...DEFAULT_THEME,
  },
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

export const DEFAULT_AUDIO_URL = './default-audio.mp3';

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
  use_synth_music: false,
  letter_salutation: 'My love,',
  letter_body:
    'every bloom here is for you. In this new year, I still choose you, today and always.',
  sender_name: 'Surya',
  seal_initial: 'S',
  theme: { ...DEFAULT_THEME },
};
