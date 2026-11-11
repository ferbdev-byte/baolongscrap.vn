#!/usr/bin/env node
/**
 * Kiểm tra on-page SEO trên HTML đã render (không phải trên mã nguồn).
 *
 *   node check-onpage.mjs [--base http://localhost:3100] [--site https://baolongscrap.vn] /duong-dan-1 /duong-dan-2
 *
 * --base  nơi lấy HTML (máy chủ local sau khi build, hoặc trang đang chạy thật). Mặc định http://localhost:3100
 * --site  tên miền chính thức mà canonical và sitemap phải dùng. Mặc định https://baolongscrap.vn
 *
 * Mã thoát 0 khi mọi trang đạt, 1 khi có lỗi. Cảnh báo (WARN) không làm hỏng mã thoát.
 */

const args = process.argv.slice(2);
let base = 'http://localhost:3100';
let site = 'https://baolongscrap.vn';
const paths = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--base') base = args[++i];
  else if (args[i] === '--site') site = args[++i];
  else paths.push(args[i]);
}
base = base.replace(/\/$/, '');
site = site.replace(/\/$/, '');

if (paths.length === 0) {
  console.error(
    'Thiếu đường dẫn. Ví dụ: node check-onpage.mjs --base http://localhost:3100 /thu-mua-phe-lieu-rach-gia'
  );
  process.exit(1);
}

const decode = text =>
  text
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
const stripTags = html =>
  decode(html.replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();
const length = text => [...text].length;
const attr = (tag, name) => {
  const match =
    tag.match(new RegExp(`\\b${name}\\s*=\\s*"([^"]*)"`, 'i')) ||
    tag.match(new RegExp(`\\b${name}\\s*=\\s*'([^']*)'`, 'i'));
  return match ? decode(match[1]) : null;
};
const tags = (html, name) => html.match(new RegExp(`<${name}\\b[^>]*>`, 'gi')) || [];

function jsonLdTypes(html) {
  const types = new Set();
  const broken = [];
  const blocks =
    html.match(
      /<script\b[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi
    ) || [];
  const walk = node => {
    if (Array.isArray(node)) return node.forEach(walk);
    if (!node || typeof node !== 'object') return;
    if (node['@type']) [].concat(node['@type']).forEach(type => types.add(type));
    Object.values(node).forEach(walk);
  };
  for (const block of blocks) {
    const body = block.replace(/^<script\b[^>]*>/i, '').replace(/<\/script>$/i, '');
    try {
      walk(JSON.parse(body));
    } catch (error) {
      broken.push(error.message);
    }
  }
  return { types: [...types], broken, count: blocks.length };
}

async function checkPage(path, sitemapXml) {
  const errors = [];
  const warnings = [];
  const expected = site + (path === '/' ? '' : path);
  let response;
  try {
    response = await fetch(base + path, { redirect: 'manual' });
  } catch (error) {
    return {
      path,
      errors: [`Không tải được ${base + path}: ${error.message}`],
      warnings,
      info: {},
    };
  }
  if (response.status !== 200) {
    return {
      path,
      errors: [`HTTP ${response.status} (cần 200, không chuyển hướng)`],
      warnings,
      info: {},
    };
  }
  const html = await response.text();

  const titles = html.match(/<title\b[^>]*>[\s\S]*?<\/title>/gi) || [];
  const title = titles[0] ? stripTags(titles[0]) : '';
  if (titles.length !== 1) errors.push(`Có ${titles.length} thẻ <title> (cần đúng 1)`);
  if (title && length(title) > 60)
    errors.push(`Title dài ${length(title)} ký tự (Google cắt ở khoảng 60): "${title}"`);

  const metas = tags(html, 'meta');
  const descriptions = metas.filter(
    tag => (attr(tag, 'name') || '').toLowerCase() === 'description'
  );
  const description = descriptions[0] ? attr(descriptions[0], 'content') || '' : '';
  if (descriptions.length !== 1)
    errors.push(`Có ${descriptions.length} meta description (cần đúng 1)`);
  if (description && (length(description) < 110 || length(description) > 155))
    errors.push(`Meta description dài ${length(description)} ký tự (cần 110 đến 155)`);

  const robots = metas
    .filter(tag => (attr(tag, 'name') || '').toLowerCase() === 'robots')
    .map(tag => attr(tag, 'content') || '');
  if (robots.some(value => /noindex/i.test(value)))
    errors.push(`Trang đang bị chặn index: robots="${robots.join(' | ')}"`);

  const canonicals = tags(html, 'link').filter(
    tag => (attr(tag, 'rel') || '').toLowerCase() === 'canonical'
  );
  const canonical = canonicals[0] ? attr(canonicals[0], 'href') || '' : '';
  if (canonicals.length !== 1) errors.push(`Có ${canonicals.length} thẻ canonical (cần đúng 1)`);
  else if (canonical.replace(/\/$/, '') !== expected)
    errors.push(`Canonical là "${canonical}", cần "${expected}"`);

  const h1s = (html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi) || []).map(stripTags);
  if (h1s.length !== 1) errors.push(`Có ${h1s.length} thẻ H1 (cần đúng 1): ${JSON.stringify(h1s)}`);

  const lang = attr(tags(html, 'html')[0] || '', 'lang');
  if (lang !== 'vi') warnings.push(`<html lang="${lang}"> (mong đợi "vi")`);

  const ogTitle = metas.some(tag => attr(tag, 'property') === 'og:title');
  const ogDescription = metas.some(tag => attr(tag, 'property') === 'og:description');
  if (!ogTitle || !ogDescription) warnings.push('Thiếu og:title hoặc og:description');

  const jsonLd = jsonLdTypes(html);
  for (const message of jsonLd.broken) errors.push(`JSON-LD không đọc được: ${message}`);
  if (jsonLd.count === 0) warnings.push('Không có JSON-LD');

  const imagesWithoutAlt = tags(html, 'img').filter(tag => attr(tag, 'alt') === null).length;
  if (imagesWithoutAlt > 0) warnings.push(`${imagesWithoutAlt} ảnh không có thuộc tính alt`);

  if (sitemapXml === null) warnings.push('Không tải được /sitemap.xml nên chưa đối chiếu');
  else if (
    !sitemapXml.includes(`<loc>${expected}</loc>`) &&
    !sitemapXml.includes(`<loc>${expected}/</loc>`)
  )
    errors.push(`Sitemap không có ${expected}`);

  return {
    path,
    errors,
    warnings,
    info: { title, description, canonical, h1: h1s[0] || '', jsonLd: jsonLd.types },
  };
}

let sitemapXml = null;
try {
  const response = await fetch(base + '/sitemap.xml');
  if (response.ok) sitemapXml = await response.text();
} catch {
  sitemapXml = null;
}

const results = [];
for (const path of paths)
  results.push(await checkPage(path.startsWith('/') ? path : `/${path}`, sitemapXml));

const seen = new Map();
for (const result of results) {
  for (const field of ['title', 'description']) {
    const value = result.info[field];
    if (!value) continue;
    const key = `${field}:${value}`;
    if (seen.has(key)) result.errors.push(`Trùng ${field} với ${seen.get(key)}`);
    else seen.set(key, result.path);
  }
}

let failed = 0;
for (const result of results) {
  const ok = result.errors.length === 0;
  if (!ok) failed++;
  console.log(`\n${ok ? 'ĐẠT ' : 'LỖI '} ${result.path}`);
  if (result.info.title !== undefined) {
    console.log(`  title (${length(result.info.title)}): ${result.info.title}`);
    console.log(`  description (${length(result.info.description)}): ${result.info.description}`);
    console.log(`  h1: ${result.info.h1}`);
    console.log(`  canonical: ${result.info.canonical}`);
    console.log(`  json-ld: ${result.info.jsonLd.join(', ') || '(không có)'}`);
  }
  for (const message of result.errors) console.log(`  ERROR ${message}`);
  for (const message of result.warnings) console.log(`  WARN  ${message}`);
}
console.log(
  `\nKết quả: ${results.length - failed}/${results.length} trang đạt (nguồn HTML: ${base})`
);
process.exit(failed === 0 ? 0 : 1);
