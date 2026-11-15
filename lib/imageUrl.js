/**
 * Asks Cloudinary for a resized, modern format version of an image.
 * f_auto picks WebP or AVIF per browser, q_auto tunes quality, and c_limit
 * only ever scales down. Other URLs (such as local uploads) pass through.
 */
export function optimizedImageUrl(url, width) {
  if (!url || !url.includes("res.cloudinary.com") || !url.includes("/upload/")) return url;
  return url.replace("/upload/", `/upload/f_auto,q_auto,c_limit,w_${width}/`);
}
