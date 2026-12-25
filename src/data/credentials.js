/**
 * Certificates and licence the owner sent as photos of the real papers (23/12/2026). Every word here matches
 * the papers; nothing else about them goes on the site: no signer's name, no old quote prices, and for
 * ISO/IEC 27001:2022 only the standard's name (no certificate yet: its number, issuer and dates stay unknown).
 */

export const PERMIT = { name: 'Giấy phép môi trường', number: '804/GPMT-UBND', date: '08/11/2023' };

export const ISO_14001 = {
  name: 'TCVN ISO 14001:2015',
  subject: 'Hệ thống quản lý môi trường',
  number: 'HT.04.1525',
  issuer: 'Văn phòng Chứng nhận Chất lượng (BQC)',
  from: '28/03/2024',
  to: '27/03/2027',
  validFrom: '2024-03-28',
  validUntil: '2027-03-27',
  scope:
    'thu mua phế liệu không nguy hại; tiêu hủy tài liệu dạng giấy, loại điện tử, loại nhạy cảm, mật đã hết thời gian lưu trữ như hồ sơ bệnh án, tài liệu ngân hàng, hồ sơ thi cử; tổ chức vệ sinh môi trường khu vực sau khi thu mua phế liệu',
};

export const ISO_27001 = {
  name: 'ISO/IEC 27001:2022',
  subject: 'Hệ thống quản lý an toàn thông tin',
};

/** The block shown on the two focus service pages and on the capability profile. */
export const CREDENTIAL_ITEMS = [
  { title: PERMIT.name, text: `Số ${PERMIT.number}, ký ngày ${PERMIT.date}.` },
  {
    title: ISO_14001.name,
    text: `${ISO_14001.subject}. Chứng chỉ số ${ISO_14001.number} do ${ISO_14001.issuer} cấp, hiệu lực từ ${ISO_14001.from} đến ${ISO_14001.to}. Lĩnh vực: ${ISO_14001.scope}.`,
  },
  { title: ISO_27001.name, text: `${ISO_27001.subject}.` },
  {
    title: 'Máy hủy giấy công nghiệp',
    text: 'Cắt tài liệu thành sợi, bề mặt dưới 2 cm. Có thể bố trí máy, nhân công và phương tiện vận chuyển tại địa điểm của khách hàng.',
  },
];

/**
 * schema.org for the Organization node: the permit as hasCredential, the two ISO standards as hasCertification.
 * schema.org defines validFrom/validUntil on neither EducationalOccupationalCredential nor its parents, but does
 * define validFrom, expires, issuedBy and certificationIdentification on Certification (vocabulary read 24/12/2026).
 */
export const CREDENTIAL_SCHEMA = [
  {
    '@type': 'EducationalOccupationalCredential',
    name: PERMIT.name,
    credentialCategory: 'license',
    identifier: PERMIT.number,
    dateCreated: '2023-11-08', // the day it was signed
  },
];

export const CERTIFICATION_SCHEMA = [
  {
    '@type': 'Certification',
    name: ISO_14001.name,
    certificationIdentification: ISO_14001.number,
    issuedBy: { '@type': 'Organization', name: ISO_14001.issuer },
    validFrom: ISO_14001.validFrom,
    expires: ISO_14001.validUntil,
  },
  { '@type': 'Certification', name: ISO_27001.name },
];
