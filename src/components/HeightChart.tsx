import type { CSSProperties } from "react";
import { Kid, LyingBaby, type KidProps } from "./Kid";

const kids: (KidProps & { age: string; className?: string })[] = [
  { age: "1 ขวบ", cm: 75, heads: 3.5, hair: "topknot", top: "#ffffff", bottom: "#f57f30" },
  {
    age: "2 ขวบ",
    cm: 87,
    heads: 3.8,
    hair: "bob",
    top: "#f57f30",
    bottom: "#1c2c50",
    skirt: true,
    pose: "wave",
    skin: "#d9a47a",
  },
  { age: "3 ขวบ", cm: 96, heads: 4.05, hair: "short", top: "#ffcd43", bottom: "#3f7d68" },
  {
    age: "4 ขวบ",
    cm: 103,
    heads: 4.25,
    hair: "pigtails",
    top: "#ffffff",
    bottom: "#d8483e",
    skirt: true,
    className: "max-sm:hidden",
  },
  {
    age: "6 ขวบ",
    cm: 116,
    heads: 4.6,
    hair: "short",
    top: "#3f7d68",
    bottom: "#1c2c50",
    pose: "measure",
    skin: "#d9a47a",
  },
];

const MAX = 130;

/** The tape on the wall. Shares --cm with the figures, so the marks are true to them. */
export function WallTape() {
  const marks = Array.from({ length: MAX / 5 + 1 }, (_, i) => i * 5);
  return (
    <svg
      viewBox={`0 0 20 ${MAX}`}
      style={{ width: "calc(var(--cm) * 20)", height: `calc(var(--cm) * ${MAX})` }}
      className="block shrink-0"
      aria-hidden
    >
      <rect width="20" height={MAX} fill="#ffcd43" />
      {marks.slice(1, -1).map((m) => (
        <g key={m}>
          <path
            d={`M0 ${MAX - m} H${m % 10 ? 4 : 7}`}
            stroke="#1c2c50"
            strokeWidth={m % 10 ? 0.5 : 0.9}
          />
          {m % 10 === 0 && (
            <text
              x="18"
              y={MAX - m + 2}
              fontSize="5.6"
              fontWeight="600"
              textAnchor="end"
              fill="#1c2c50"
            >
              {m}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

export default function HeightChart() {
  return (
    <div className="chart" role="img" aria-label="ภาพวาดเด็กวัย 3 เดือนถึง 6 ขวบ ยืนเรียงกันข้างสายวัดส่วนสูง">
      <div className="wrap flex items-end justify-between">
        <div className="grow-up" style={{ "--i": 0 } as CSSProperties}>
          <LyingBaby />
        </div>
        {kids.map(({ age, className = "", ...kid }, i) => (
          <div
            key={age}
            className={`grow-up ${className}`}
            style={{ "--i": i + 1 } as CSSProperties}
          >
            <Kid {...kid} />
          </div>
        ))}
        <WallTape />
      </div>
      <div className="bg-floor">
        <div className="wrap flex justify-between py-3 text-sm font-semibold sm:text-base">
          <span className="text-center" style={{ width: "calc(var(--cm) * 62)" }}>
            3 เดือน
          </span>
          {kids.map(({ age, cm, className = "" }) => (
            <span
              key={age}
              className={`text-center whitespace-nowrap ${className}`}
              style={{ width: `calc(var(--cm) * ${cm * 0.46})` }}
            >
              {age}
            </span>
          ))}
          <span className="text-center" style={{ width: "calc(var(--cm) * 20)" }}>
            ซม.
          </span>
        </div>
      </div>
    </div>
  );
}
