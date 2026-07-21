import type { SVGProps } from "react";

export function XIcon({ size = 16, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M18.244 2H21l-6.51 7.44L22 22h-6.797l-4.77-6.24L4.8 22H2l7.02-8.02L2 2h6.914l4.35 5.75L18.244 2Zm-2.383 18h1.88L8.24 4H6.24l9.62 16Z" />
    </svg>
  );
}
