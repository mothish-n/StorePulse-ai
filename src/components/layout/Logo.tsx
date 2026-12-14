export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="var(--color-sun)" />
        <path d="M5 18h6l3-9 5 15 3-9h5" fill="none" stroke="var(--color-ink)" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="title text-lg whitespace-nowrap">StorePulse AI</span>
    </span>
  );
}
