export function BrandMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="32" height="32" rx="8" fill="#0e2a47" />
      <rect x="8" y="17" width="3.5" height="7" rx="1" fill="#bcd8ef" />
      <rect x="14.25" y="13" width="3.5" height="11" rx="1" fill="#ffffff" />
      <rect x="20.5" y="8" width="3.5" height="16" rx="1" fill="#d98324" />
    </svg>
  );
}
