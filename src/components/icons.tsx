import type { SVGProps } from 'react';
import Image from 'next/image';

export function JamonIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <Image
      src="https://i.pinimg.com/originals/7a/42/01/7a420101b2e3a3c4c3c843874a674c53.jpg"
      alt="Jamón Delicatessen Logo"
      width={props.width ? Number(props.width) : 24}
      height={props.height ? Number(props.height) : 24}
      className={props.className}
      style={{ filter: 'invert(1)' }}
    />
  );
}
