import { cn } from "@/lib/utils";

type BrandIconProps = {
  className?: string;
};

export function BrandIcon({ className }: BrandIconProps) {
  return (
    <svg
      aria-hidden="true"
      className={cn("h-10 w-10", className)}
      fill="none"
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect fill="url(#brand-bg)" height="64" rx="16" width="64" />
      <path
        d="M31.7 18.5c-5.9 0-11.1 3.1-13.8 7.8-1.2 2.1-1.8 4.4-1.8 6.9 0 8.6 6.9 15.5 15.6 15.5s15.6-6.9 15.6-15.5c0-2.5-.6-4.8-1.8-6.9-2.7-4.7-7.9-7.8-13.8-7.8Z"
        fill="url(#tomato-body)"
      />
      <path
        d="M31.7 22.5c6 0 10.8 4.8 10.8 10.7S37.7 43.9 31.7 43.9 20.9 39.1 20.9 33.2s4.8-10.7 10.8-10.7Z"
        stroke="white"
        strokeLinecap="round"
        strokeWidth="4"
      />
      <path
        d="M31.7 29.2v5.2l-3.9 2.2"
        stroke="white"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <path
        d="M27.7 17.7c1.7-4.6 6.1-6 9.5-5.2-.6 3.5-3.6 6.4-8.1 6.9"
        fill="#A9D79E"
      />
      <path
        d="M28.2 18.5c-2.4-3-5.7-3.4-8.1-2.2 1.1 2.8 3.7 4.6 7.3 4.4"
        fill="#D6EDB8"
      />
      <path
        d="M46.3 42.6c4.5-1.8 6.9-5.4 6.2-9.3"
        stroke="white"
        strokeLinecap="round"
        strokeWidth="3"
        opacity="0.72"
      />
      <path
        d="M12 37.5c-1.2-5.2.4-10.2 4.5-13.8"
        stroke="#FFE7DF"
        strokeLinecap="round"
        strokeWidth="3"
        opacity="0.72"
      />
      <defs>
        <linearGradient
          gradientUnits="userSpaceOnUse"
          id="brand-bg"
          x1="8"
          x2="56"
          y1="5"
          y2="59"
        >
          <stop stopColor="#EF604A" />
          <stop offset="1" stopColor="#C9342B" />
        </linearGradient>
        <linearGradient
          gradientUnits="userSpaceOnUse"
          id="tomato-body"
          x1="20"
          x2="45"
          y1="18"
          y2="48"
        >
          <stop stopColor="#FF8167" />
          <stop offset="1" stopColor="#E24635" />
        </linearGradient>
      </defs>
    </svg>
  );
}
