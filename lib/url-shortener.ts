// lib/url-shortener.ts
const BASE62_CHARS = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

export function generateSlug(length: number = 7): string {
  let slug = "";
  for (let i = 0; i < length; i++) {
    slug += BASE62_CHARS[Math.floor(Math.random() * BASE62_CHARS.length)];
  }
  return slug;
}

// Simple collision-resistant slug generator (we'll improve with DB check later)
export function isValidUrl(url: string): boolean {
  try {
    new URL(url.startsWith("http") ? url : `https://${url}`);
    return true;
  } catch {
    return false;
  }
}