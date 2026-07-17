/**
 * Stylized placeholder QR — a seeded pattern that looks like a scannable
 * code, not a real encoder. Swap for a real QR library once check-in
 * scanning is wired to a backend.
 */
export function QRBlock({ seed = "x", size = 180 }: { seed?: string; size?: number }) {
  const n = 21;
  const cell = size / n;
  let s = 0;
  for (const c of seed) s = (s * 31 + c.charCodeAt(0)) % 99_999;

  const grid: boolean[] = [];
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      s = (s * 1_103_515_245 + 12_345) & 0x7fffffff;
      const corner = (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
      if (corner) {
        const lx = x >= n - 7 ? x - (n - 7) : x;
        const ly = y >= n - 7 ? y - (n - 7) : y;
        const onAnchor = lx === 0 || lx === 6 || ly === 0 || ly === 6 || (lx >= 2 && lx <= 4 && ly >= 2 && ly <= 4);
        grid.push(onAnchor);
      } else {
        grid.push((s & 1) === 0);
      }
    }
  }

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        {grid.map((on, i) => {
          if (!on) return null;
          const x = (i % n) * cell;
          const y = Math.floor(i / n) * cell;
          return <rect key={i} x={x} y={y} width={cell} height={cell} fill="var(--ink)" rx={cell * 0.15} />;
        })}
      </svg>
      <div
        className="absolute top-1/2 left-1/2 flex items-center justify-center rounded-[10px] italic"
        style={{
          transform: "translate(-50%, -50%)",
          width: size * 0.2,
          height: size * 0.2,
          background: "var(--primary)",
          color: "var(--on-primary)",
          boxShadow: "0 0 0 5px var(--surface)",
          fontFamily: "var(--font-display)",
          fontSize: size * 0.11,
        }}
      >
        a
      </div>
    </div>
  );
}
