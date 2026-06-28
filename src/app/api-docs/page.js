'use client';
import { useEffect } from 'react';
import Head from 'next/head';

export default function ApiDocs() {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://cdn.redoc.ly/redoc/latest/bundles/redoc.standalone.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <div className="bg-white min-h-screen pt-24 pb-12">
      <Head>
        <title>API Documentation - Baolong Scrap</title>
      </Head>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <redoc spec-url="/openapi.yaml"></redoc>
      </div>
    </div>
  );
}
