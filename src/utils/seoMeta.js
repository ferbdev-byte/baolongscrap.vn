// Google shows roughly 60 characters of a title and 155 of a description; longer ones are cut mid-phrase.
const SUFFIX = ' | Bảo Long Scrap';
const TITLE_MAX = 60;
const DESCRIPTION_MAX = 155;

/** Title for a post: drops a repeated brand, and leaves the site suffix off when it would not fit. */
export function postMetaTitle(title) {
  const base = title.replace(/\s*[-–|]\s*Bảo Long Scrap\s*$/i, '').trim();
  return base.length + SUFFIX.length > TITLE_MAX ? { absolute: base } : base;
}

/** Description cut at a word boundary, with an ellipsis when it was shortened. */
export function postMetaDescription(text, max = DESCRIPTION_MAX) {
  const clean = (text || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,.;:–-]+$/, '') + '…';
}

/** Absolute URL for a cover image: tracking stores either a site path (/blogs/x.jpg) or a full https URL. */
export function absoluteImageUrl(src, siteUrl = 'https://baolongscrap.vn') {
  const clean = String(src || '')
    .replace('../public', '')
    .trim();
  if (!clean) return null;
  if (/^https?:\/\//i.test(clean)) return clean;
  return siteUrl + (clean.startsWith('/') ? clean : '/' + clean);
}
