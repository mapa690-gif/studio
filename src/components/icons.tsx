import type { SVGProps } from 'react';
import Image from 'next/image';

export function JamonIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <Image
      src="https://ibericostorreon.com/cdn/shop/articles/port_oscura_JAMON_PIEZA_ENTERA-FONDO_NEGRO-ETIQUETA_f407d4eb-c1e7-401e-836e-2a4c129e1e10.jpg?v=1744803971"
      alt="Jamón Delicatessen Logo"
      width={props.width ? Number(props.width) : 48}
      height={props.height ? Number(props.height) : 48}
      className={props.className}
      style={{ borderRadius: '50%' }}
    />
  );
}
