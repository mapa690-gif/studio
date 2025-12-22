import type { SVGProps } from 'react';

export function JamonIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M18.7,3.3C16.3,1.9,13.4,2.3,11,4.8L4.8,11c-2.5,2.5-2.9,5.4-1.5,7.8s4,4,7.8,1.5l6.2-6.2c2.5-2.5,2.9-5.4,1.5-7.8" />
      <path d="M6.5,12.5l5,5" />
      <path d="M9,15l6-6" />
    </svg>
  );
}
