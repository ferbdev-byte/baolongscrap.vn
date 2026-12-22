import Link from 'next/link';
import RedocViewer from './RedocViewer';

export const metadata = {
  title: 'Tài liệu API',
  alternates: { canonical: '/api-docs' },
  // a technical page for developers, not an answer to a search
  robots: { index: false, follow: true },
};

export default function ApiDocs() {
  return (
    <section className="khu api-docs">
      <nav className="vet" aria-label="Đường dẫn">
        <Link href="/">Trang chủ</Link> / <span aria-current="page">Tài liệu API</span>
      </nav>
      <div className="khu-dau">
        <h1 className="tieu">Tài liệu API</h1>
        <p className="tieu-phu">
          Mô tả các API của website theo chuẩn OpenAPI. Có thể tải tệp gốc:{' '}
          <a href="/openapi.yaml">openapi.yaml</a>.
        </p>
      </div>
      <RedocViewer />
    </section>
  );
}
