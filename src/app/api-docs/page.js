import Link from 'next/link';
import RedocViewer from './RedocViewer';

export const metadata = {
  title: 'Tài liệu API',
  alternates: { canonical: '/api-docs' },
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
