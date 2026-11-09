'use client';

import Image from 'next/image';
import Tilt3D from '../UI/Tilt3D';

export default function MdxImage(props) {
  // Bọc Next/Image trong một Client Component để tránh lỗi RSC propTypes
  return (
    <Tilt3D as="span" max={5} className="my-8 block overflow-hidden rounded-3xl">
      <Image alt={props.alt || ''} {...props} />
    </Tilt3D>
  );
}

// Markdown `![alt](src)` images in post content
export function MdxImg({ alt, ...props }) {
  return (
    <Tilt3D as="span" max={5} className="my-8 block overflow-hidden rounded-3xl">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt={alt || ''} loading="lazy" {...props} className="!my-0 w-full" />
    </Tilt3D>
  );
}
