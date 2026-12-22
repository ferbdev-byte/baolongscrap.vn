'use client';
import { useEffect } from 'react';

/** Loads the Redoc viewer for /openapi.yaml after the page has rendered. */
export default function RedocViewer() {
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

  return <redoc spec-url="/openapi.yaml"></redoc>;
}
