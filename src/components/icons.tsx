import type { SVGProps } from 'react';
import Image from 'next/image';

export function JamonIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <Image
      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7Fx0Q4YqoNFBrJVS7yrv3Utefih_k6QoyaA&s"
      alt="Jamón Delicatessen Logo"
      width={props.width ? Number(props.width) : 24}
      height={props.height ? Number(props.height) : 24}
      className={props.className}
      style={{ filter: 'invert(1)' }}
    />
  );
}
