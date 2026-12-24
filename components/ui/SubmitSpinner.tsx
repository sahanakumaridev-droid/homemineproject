export function SubmitSpinner({ label = 'Sending your request…' }: { label?: string }) {
  return (
    <span className="inline-flex items-center justify-center gap-2.5" aria-live="polite">
      <svg className="h-5 w-5 shrink-0 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden>
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-25" />
        <path
          fill="currentColor"
          d="M4 12a8 8 0 018-8V2C5.373 2 2 5.373 2 12h2z"
          className="opacity-90"
        />
      </svg>
      <span>{label}</span>
    </span>
  );
}
