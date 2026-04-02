// lib/url-shortener.ts
const BASE62_CHARS = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

export function generateSlug(length: number = 7): string {
  let slug = "";
  for (let i = 0; i < length; i++) {
    slug += BASE62_CHARS[Math.floor(Math.random() * BASE62_CHARS.length)];
  }
  return slug;
}

export function isValidUrl(urlString: string): boolean {
  try {
    let url = urlString;
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      url = 'https://' + url;
    }
    new URL(url);
    return true;
  } catch {
    return false;
  }
}