import { forwardRef, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";

interface BaseProps {
  label?: string;
  helperText?: string;
  error?: string;
  big?: boolean;
}

type InputProps = BaseProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, "className"> & { multiline?: false };
type TextareaProps = BaseProps &
  Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "className"> & { multiline: true };

const fieldStyle = (big?: boolean, hasError?: boolean) => ({
  width: "100%",
  boxSizing: "border-box" as const,
  padding: big ? "14px 16px" : "12px 14px",
  background: "var(--surface)",
  border: `1px solid ${hasError ? "var(--danger)" : "var(--ink-08)"}`,
  borderRadius: 14,
  fontFamily: big ? "var(--font-display)" : "var(--font-ui)",
  fontSize: big ? 24 : 15,
  color: "var(--ink)",
  outline: "none",
  letterSpacing: big ? -0.5 : 0,
});

export const Input = forwardRef<HTMLInputElement | HTMLTextAreaElement, InputProps | TextareaProps>(
  function Input({ label, helperText, error, big, multiline, id, ...rest }, ref) {
    const fieldId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
    return (
      <div>
        {label && (
          <label
            htmlFor={fieldId}
            className="mb-2 block text-[11px] font-semibold uppercase"
            style={{ color: "var(--ink-50)", fontFamily: "var(--font-ui)", letterSpacing: 1.4 }}
          >
            {label}
          </label>
        )}
        {multiline ? (
          <textarea
            id={fieldId}
            ref={ref as React.Ref<HTMLTextAreaElement>}
            rows={4}
            style={fieldStyle(big, !!error)}
            aria-invalid={!!error}
            aria-describedby={error ? `${fieldId}-error` : undefined}
            {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
          />
        ) : (
          <input
            id={fieldId}
            ref={ref as React.Ref<HTMLInputElement>}
            style={fieldStyle(big, !!error)}
            aria-invalid={!!error}
            aria-describedby={error ? `${fieldId}-error` : undefined}
            {...(rest as InputHTMLAttributes<HTMLInputElement>)}
          />
        )}
        {error ? (
          <div id={`${fieldId}-error`} className="mt-1.5 text-xs" style={{ color: "var(--danger)", fontFamily: "var(--font-ui)" }}>
            {error}
          </div>
        ) : helperText ? (
          <div className="mt-1.5 text-xs" style={{ color: "var(--ink-50)", fontFamily: "var(--font-ui)" }}>
            {helperText}
          </div>
        ) : null}
      </div>
    );
  },
);
