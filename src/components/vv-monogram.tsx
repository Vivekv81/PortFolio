import { cn } from "@/lib/utils";

export function VvMonogram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      role="presentation"
      focusable="false"
      aria-hidden="true"
      className={cn("overflow-visible", className)}
    >
      <g className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-[0.4px]">
        <path
          d="M5.6 10.2 11.9 28.6 18.2 10.2"
          fill="none"
          stroke="var(--brand)"
          strokeWidth="1.85"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M4.1 9.1h3.2M16.5 9.1h3.2"
          stroke="var(--brand)"
          strokeWidth="1"
          strokeLinecap="square"
          strokeOpacity="0.55"
        />
      </g>
      <g className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[0.4px]">
        <path
          d="M21.8 10.2 28.1 28.6 34.4 10.2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="square"
          strokeLinejoin="miter"
          strokeOpacity="0.9"
        />
        <path
          d="M20.3 9.1h3.2M32.7 9.1h3.2"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="square"
          strokeOpacity="0.3"
        />
      </g>
    </svg>
  );
}
