import type { SVGProps } from 'react';
import Image from 'next/image';

export function JamonIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <Image
      src="/logo.png"
      alt="Jamón Delicatessen Logo"
      width={props.width ? Number(props.width) : 48}
      height={props.height ? Number(props.height) : 48}
      className={props.className}
    />
  );
}
