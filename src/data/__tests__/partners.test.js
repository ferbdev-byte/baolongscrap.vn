import fs from 'fs';
import path from 'path';
import { PARTNERS } from '../partners';
import { PHOTOS } from '../photos';

const PUBLIC = path.join(__dirname, '..', '..', '..', 'public');

describe('partners on the home page', () => {
  it('are the seven chosen units, each with its logo file and a real work photo', () => {
    expect(PARTNERS).toHaveLength(7);
    const slugs = PARTNERS.map(p => p.slug);
    expect(new Set(slugs).size).toBe(7);
    for (const p of PARTNERS) {
      expect(fs.existsSync(path.join(PUBLIC, 'doi-tac', `${p.slug}.svg`))).toBe(true);
      expect(p.w).toBeGreaterThan(0);
      expect(p.h).toBeGreaterThan(0);
      expect(PHOTOS[p.photo]).toBeDefined();
    }
  });

  it('name the general hospital as the owner chose on 22/12 (Kiên Giang, in Rạch Giá, not An Giang)', () => {
    const names = PARTNERS.map(p => p.name);
    expect(names).toContain('Bệnh viện Đa khoa Kiên Giang');
    expect(names.join('|')).not.toMatch(/An Giang/);
    expect(names).toContain('Hòa Bình Rạch Giá Resort');
  });
});

describe('photos', () => {
  it('exist in public/anh with their real size and a description', () => {
    for (const photo of Object.values(PHOTOS)) {
      expect(fs.existsSync(path.join(PUBLIC, photo.src))).toBe(true);
      expect(photo.w).toBeGreaterThan(0);
      expect(photo.h).toBeGreaterThan(0);
      expect(photo.alt.length).toBeGreaterThan(10);
    }
  });
});
