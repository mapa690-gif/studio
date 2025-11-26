import type { SVGProps } from 'react';
import Image from 'next/image';

export function JamonIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <Image
      src="/Screenshot 2025-11-26 at 20-12-14 Oreate AI.png"
      alt="Jamón Delicatessen Logo"
      width={props.width ? Number(props.width) : 48}
      height={props.height ? Number(props.height) : 48}
      className={props.className}
    />
  );
}
