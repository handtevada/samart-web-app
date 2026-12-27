/** A 0–6 year measuring tape with the relevant age range filled in. Ages are in months. */
export default function AgeTape({ from, to }: { from: number; to: number }) {
  const pct = (m: number) => `${(m / 72) * 100}%`;
  return (
    <div aria-hidden className="max-w-md">
      <div className="relative h-7 bg-[#eef2f7]">
        <div
          className="absolute inset-y-0 bg-tape"
          style={{ left: pct(from), width: pct(to - from) }}
        />
        {Array.from({ length: 23 }, (_, i) => (i + 1) * 3).map((m) => (
          <span
            key={m}
            className={`absolute top-0 w-px bg-ink ${m % 12 ? "h-1.5 opacity-50" : "h-3.5"}`}
            style={{ left: pct(m) }}
          />
        ))}
      </div>
      <div className="relative mt-1 h-5 text-xs leading-5 text-ink-soft">
        {[0, 1, 2, 3, 4, 5, 6].map((y) => (
          <span
            key={y}
            className={`absolute whitespace-nowrap ${y === 0 ? "" : y === 6 ? "-translate-x-full" : "-translate-x-1/2"}`}
            style={{ left: pct(y * 12) }}
          >
            {y === 6 ? "6 ปี" : y}
          </span>
        ))}
      </div>
    </div>
  );
}
