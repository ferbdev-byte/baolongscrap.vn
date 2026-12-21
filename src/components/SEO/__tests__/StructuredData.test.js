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
