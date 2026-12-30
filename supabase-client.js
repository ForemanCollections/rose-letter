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
  use_synth_music: true,
  letter_salutation: 'My love,',
  letter_body:
    'every bloom here is for you. In this new year, I still choose you, today and always.',
  sender_name: 'Surya',
  seal_initial: 'S',
};
