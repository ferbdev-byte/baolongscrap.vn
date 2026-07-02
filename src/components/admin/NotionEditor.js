'use client';

import { useState, useCallback, useMemo, useEffect } from 'react';
import dynamic from 'next/dynamic';
import 'easymde/dist/easymde.min.css';

// Tải SimpleMDE dưới dạng client-side only
const SimpleMdeReact = dynamic(() => import('react-simplemde-editor'), { ssr: false });

export default function NotionEditor({ initialContent, onChange }) {
  const [value, setValue] = useState(initialContent || '');

  useEffect(() => {
    if (initialContent !== undefined) {
      setValue(initialContent || '');
    }
  }, [initialContent]);

  const handleChange = useCallback(
    val => {
      setValue(val);
      onChange(val);
    },
    [onChange]
  );

  // Cấu hình tuỳ chọn cho Markdown Editor
  const autofocusNoSpellcheckerOptions = useMemo(() => {
    return {
      autofocus: false,
      spellChecker: false,
      hideIcons: ['side-by-side', 'fullscreen'],
      showIcons: ['code', 'table'],
      placeholder: "Nhập nội dung bài viết bằng Markdown... Gõ '#' để tạo tiêu đề...",
      status: false,
    };
  }, []);

  return (
    <div className="rounded-lg overflow-hidden bg-white">
      <SimpleMdeReact
        value={value}
        onChange={handleChange}
        options={autofocusNoSpellcheckerOptions}
      />
    </div>
  );
}
