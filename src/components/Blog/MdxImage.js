'use client';

import Image from 'next/image';

export default function MdxImage(props) {
  // Bọc Next/Image trong một Client Component để tránh lỗi RSC propTypes
  return <Image alt={props.alt || ''} {...props} />;
}
