import fs from 'fs';
import path from 'path';
import businessData from '../../../data/businessData.json';
import { COMPANY, LOCAL_PAGES } from '../../../data/localPages';
import {
  OrganizationStructuredData,
  PageStructuredData,
  WebsiteStructuredData,
} from '../StructuredData';

const PUBLIC = path.join(__dirname, '..', '..', '..', '..', 'public');

// The components return one <script> element; its JSON is what Google reads
const jsonLd = Component => JSON.parse(Component().props.dangerouslySetInnerHTML.__html);

describe('structured data', () => {
  it('home LocalBusiness uses the same name, address and phone as the service pages', () => {
    expect(businessData.telephone).toBe(COMPANY.phoneIntl);
    expect(businessData.address.streetAddress).toBe(COMPANY.streetAddress);
    expect(businessData.address.addressRegion).toBe('An Giang');
  });

  it('home LocalBusiness image is a file the site really serves', () => {
    // a hashed /_next/static path dies at the next build; Google answered 400 for the old one
    const file = businessData.image.replace(COMPANY.siteUrl, '');
    expect(file).not.toContain('_next');
    expect(fs.existsSync(path.join(PUBLIC, file))).toBe(true);
  });

  it('site-wide Organization carries the hotline and street address', () => {
    const org = jsonLd(OrganizationStructuredData);
    expect(org.contactPoint.telephone).toBe(COMPANY.phoneIntl);
    expect(org.address.streetAddress).toBe(COMPANY.streetAddress);
  });

  it('home LocalBusiness and site Organization are one entity with the same profiles and hours', () => {
    const org = jsonLd(OrganizationStructuredData);
    expect(org['@id']).toBe(COMPANY.orgId);
    expect(businessData['@id']).toBe(COMPANY.orgId);
    expect(jsonLd(WebsiteStructuredData).publisher['@id']).toBe(COMPANY.orgId);
    expect(org.sameAs).toEqual(businessData.sameAs);
    expect(businessData.sameAs).toEqual(COMPANY.sameAs);
    const [hours] = businessData.openingHoursSpecification;
    expect(hours.dayOfWeek).toEqual(COMPANY.hours.days);
    expect([hours.opens, hours.closes]).toEqual([COMPANY.hours.opens, COMPANY.hours.closes]);
  });

  it('Organization states only the sourced company facts: founded 2022 and the tax id', () => {
    const org = jsonLd(OrganizationStructuredData);
    expect(org.foundingDate).toBe('2022');
    expect(org.taxID).toBe('1702260628');
  });

  it('Organization lists the credentials of the owner papers as valid schema.org nodes', () => {
    const org = jsonLd(OrganizationStructuredData);
    expect(org.hasCredential.map(c => c.name)).toEqual([
      'Giấy phép môi trường',
      'TCVN ISO 14001:2015',
      'ISO/IEC 27001:2022',
    ]);
    for (const credential of org.hasCredential) {
      expect(credential['@type']).toBe('EducationalOccupationalCredential');
      for (const key of ['validFrom', 'validUntil'])
        if (credential[key]) expect(credential[key]).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
    const [permit, iso14001, iso27001] = org.hasCredential;
    expect(permit.identifier).toBe('804/GPMT-UBND');
    expect(iso14001.identifier).toBe('HT.04.1525');
    expect([iso14001.validFrom, iso14001.validUntil]).toEqual(['2024-03-28', '2027-03-27']);
    // 27001: name only, no number, issuer or dates until the owner sends the certificate
    expect(Object.keys(iso27001).sort()).toEqual(['@type', 'name']);
  });

  // Owner 22/12/2026: 15+ years, 500+ tonnes/year, 1000+ customers were never true; no unsourced counts on the site
  it('site text carries no experience, tonnage or customer-count claims', () => {
    const SRC = path.join(__dirname, '..', '..', '..');
    const files = [path.join(PUBLIC, 'llms.txt')];
    const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).forEach(e => {
      const f = path.join(dir, e.name);
      if (e.isDirectory()) { if (e.name !== '__tests__') walk(f); } else if (/\.(js|jsx|json|md|mdx)$/.test(e.name)) files.push(f);
    });
    walk(SRC);
    const bad = /\b\d[\d.,]*\+\s*['"]?[^\n]{0,40}(năm kinh nghiệm|tấn|khách hàng)|(hơn|trên)\s+\d+\s+(năm kinh nghiệm|tấn|khách hàng)/i;
    expect(files.filter(f => bad.test(fs.readFileSync(f, 'utf8'))).map(f => path.relative(SRC, f))).toEqual([]);
  });

  it('site-wide company node is a LocalBusiness with hours, geo and every service page', () => {
    // one node on every page; the home page no longer prints a second one under the same @id
    const org = jsonLd(OrganizationStructuredData);
    expect(org['@type']).toBe('LocalBusiness');
    expect(org.openingHoursSpecification).toEqual(businessData.openingHoursSpecification);
    expect(org.geo).toEqual({
      '@type': 'GeoCoordinates',
      latitude: COMPANY.lat,
      longitude: COMPANY.lng,
    });
    expect(org.hasOfferCatalog.itemListElement.map(offer => offer.itemOffered.url)).toEqual(
      LOCAL_PAGES.map(page => `${COMPANY.siteUrl}/${page.slug}`)
    );
    const home = fs.readFileSync(path.join(__dirname, '..', '..', '..', 'app', 'page.js'), 'utf8');
    expect(home).not.toContain('application/ld+json');
  });

  it('page markup links the page to its breadcrumb under the home page', () => {
    const props = {
      type: 'ContactPage',
      path: '/contact',
      name: 'n',
      description: 'd',
      crumb: 'Liên hệ',
    };
    const [page, crumbs] = jsonLd(() => PageStructuredData(props))['@graph'];
    expect(page.url).toBe(`${COMPANY.siteUrl}/contact`);
    expect(page.breadcrumb['@id']).toBe(crumbs['@id']);
    expect(crumbs.itemListElement.map(item => item.name)).toEqual(['Trang chủ', 'Liên hệ']);
  });

  it('WebSite does not advertise a search page the site does not have', () => {
    const site = jsonLd(WebsiteStructuredData);
    expect(site.potentialAction).toBeUndefined();
    expect(fs.existsSync(path.join(__dirname, '..', '..', '..', 'app', 'search'))).toBe(false);
  });
});
