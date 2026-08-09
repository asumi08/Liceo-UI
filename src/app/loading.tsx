export default function Loading() {
  return (
    <div
      className="flex min-h-svh items-center justify-center bg-ink-950"
      aria-busy="true"
      aria-live="polite"
    >
      <div className="h-10 w-10 animate-pulse rounded-full border-2 border-gold-500/40 border-t-gold-500" />
    </div>
  );
}
