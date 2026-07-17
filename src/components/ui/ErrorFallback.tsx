import { Button } from "./Button";

interface ErrorFallbackProps {
  message?: string;
  onRetry?: () => void;
}

export function ErrorFallback({ message = "Something went wrong.", onRetry }: ErrorFallbackProps) {
  return (
    <div
      className="flex flex-col items-center gap-3 rounded-2xl border px-8 py-12 text-center"
      style={{ borderColor: "var(--ink-08)", background: "var(--surface)" }}
      role="alert"
    >
      <div style={{ fontFamily: "var(--font-display)", fontSize: 22, color: "var(--ink)" }}>
        Couldn&rsquo;t load this.
      </div>
      <div style={{ fontFamily: "var(--font-ui)", fontSize: 14, color: "var(--ink-50)" }}>{message}</div>
      {onRetry && (
        <Button variant="dark" size="sm" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}
