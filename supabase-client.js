import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.1';
import {
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY,
  MEDIA_BUCKET,
  DEFAULT_AUDIO_URL,
  getMediaUrl,
  hexToRgb01,
  SYMBOL_CHOICES,
  DEFAULT_THEME,
  THEME_PRESETS,
  TEMPLATES,
  getTemplate,
  DEFAULT_GREETING,
} from './config.js';

export {
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY,
  MEDIA_BUCKET,
  DEFAULT_AUDIO_URL,
  getMediaUrl,
  hexToRgb01,
  SYMBOL_CHOICES,
  DEFAULT_THEME,
  THEME_PRESETS,
  TEMPLATES,
  getTemplate,
  DEFAULT_GREETING,
};

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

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
