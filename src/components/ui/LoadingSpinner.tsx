export function LoadingSpinner({ size = 18 }: { size?: number }) {
  return (
    <div
      role="status"
      aria-label="Loading"
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        border: "2.5px solid rgba(255,255,255,0.3)",
        borderTopColor: "currentColor",
        animation: "spin 700ms linear infinite",
      }}
    />
  );
}
