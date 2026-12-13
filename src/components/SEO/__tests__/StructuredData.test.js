import fs from 'fs';
import path from 'path';
import businessData from '../../../data/businessData.json';
import { COMPANY } from '../../../data/localPages';
import { OrganizationStructuredData, WebsiteStructuredData } from '../StructuredData';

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

  it('WebSite does not advertise a search page the site does not have', () => {
    const site = jsonLd(WebsiteStructuredData);
    expect(site.potentialAction).toBeUndefined();
    expect(fs.existsSync(path.join(__dirname, '..', '..', '..', 'app', 'search'))).toBe(false);
  });
});
