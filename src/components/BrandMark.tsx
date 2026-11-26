export function BrandMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="37"
        height="37"
        rx="4"
        stroke="#B45309"
        strokeWidth="1.5"
      />
      <rect
        x="5"
        y="5"
        width="30"
        height="30"
        rx="2"
        stroke="#B45309"
        strokeOpacity="0.35"
        strokeWidth="1"
      />
      <path
        d="M14 12V28M14 20L22 12M17.5 16.5L23.5 28M26 12V28H29"
        stroke="#F8FAFC"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
