export function JarIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <ellipse cx="60" cy="110" rx="32" ry="4" className="fill-border" />
      <rect
        x="34"
        y="24"
        width="52"
        height="14"
        rx="4"
        stroke="currentColor"
        strokeWidth="3"
        className="fill-surface-raised"
      />
      <path
        d="M38 38h44c6 0 10 5 10 11v47c0 7-5 12-12 12H40c-7 0-12-5-12-12V49c0-6 4-11 10-11Z"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
        className="fill-surface-raised"
      />
      <rect
        x="40"
        y="58"
        width="40"
        height="28"
        rx="4"
        stroke="currentColor"
        strokeWidth="2"
        className="fill-primary/10"
      />
      <path
        d="M50 80c0-8 5-13 14-14 0 9-5 14-14 14Z"
        className="fill-primary"
      />
      <path
        d="M50 80l8-8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
