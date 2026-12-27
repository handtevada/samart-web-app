type Hair = "tuft" | "topknot" | "short" | "bob" | "pigtails" | "ponytail";

export type KidProps = {
  /** Height in centimetres. The drawing uses 1 unit = 1cm. */
  cm: number;
  /** How many heads tall. Younger children have proportionally larger heads. */
  heads: number;
  hair: Hair;
  top: string;
  bottom: string;
  skin?: string;
  skirt?: boolean;
  pose?: "down" | "measure" | "wave";
};

const HAIR = "#2b2220";
const INK = "#1c2c50";

export function Face({ r, hair, skin = "#f0c39c" }: { r: number; hair: Hair; skin?: string }) {
  return (
    <g>
      {hair === "bob" && (
        <path
          d={`M${-r * 1.1} ${r * 0.62} V0 A${r * 1.1} ${r * 1.1} 0 0 1 ${r * 1.1} 0 V${r * 0.62} Z`}
          fill={HAIR}
        />
      )}
      {hair === "pigtails" &&
        [-1, 1].map((s) => (
          <ellipse
            key={s}
            cx={s * r * 1.22}
            cy={r * 0.12}
            rx={r * 0.27}
            ry={r * 0.5}
            fill={HAIR}
            transform={`rotate(${s * -18} ${s * r * 1.22} ${r * 0.12})`}
          />
        ))}
      {hair === "ponytail" && (
        <path
          d={`M${r * 0.6} ${-r * 0.7} q${r * 1.1} ${r * 0.1} ${r * 0.75} ${r * 1.5} q${-r * 0.5} ${-r * 0.2} ${-r * 0.75} ${-r * 0.9} Z`}
          fill={HAIR}
        />
      )}
      {hair === "topknot" && <circle cy={-r * 1.12} r={r * 0.27} fill={HAIR} />}
      <circle cx={-r * 0.97} cy={r * 0.12} r={r * 0.17} fill={skin} />
      <circle cx={r * 0.97} cy={r * 0.12} r={r * 0.17} fill={skin} />
      <circle r={r} fill={skin} />
      {hair === "tuft" ? (
        <path
          d={`M${-r * 0.55} ${-r * 0.84} A${r} ${r} 0 0 1 ${r * 0.55} ${-r * 0.84} Q${r * 0.1} ${-r * 0.5} ${-r * 0.55} ${-r * 0.84} Z`}
          fill={HAIR}
        />
      ) : hair === "topknot" || hair === "ponytail" ? (
        <path
          d={`M${-r} ${-r * 0.02} A${r} ${r} 0 0 1 ${r} ${-r * 0.02} Q${r * 0.7} ${-r * 0.62} 0 ${-r * 0.62} Q${-r * 0.7} ${-r * 0.62} ${-r} ${-r * 0.02} Z`}
          fill={HAIR}
        />
      ) : hair === "short" ? (
        <path
          d={`M${-r * 1.02} ${-r * 0.02} A${r * 1.02} ${r * 1.06} 0 0 1 ${r * 1.02} ${-r * 0.02} L${r * 0.8} ${-r * 0.4} Q${-r * 0.1} ${-r * 0.3} ${-r * 0.5} ${-r * 0.55} Z`}
          fill={HAIR}
        />
      ) : (
        <path
          d={`M${-r * 1.03} ${r * 0.02} A${r * 1.03} ${r * 1.06} 0 0 1 ${r * 1.03} ${r * 0.02} L${r * 0.78} ${-r * 0.3} H${-r * 0.78} Z`}
          fill={HAIR}
        />
      )}
      <circle cx={-r * 0.36} cy={r * 0.14} r={r * 0.09} fill={INK} />
      <circle cx={r * 0.36} cy={r * 0.14} r={r * 0.09} fill={INK} />
      <path
        d={`M${-r * 0.24} ${r * 0.44} Q0 ${r * 0.68} ${r * 0.24} ${r * 0.44}`}
        fill="none"
        stroke={INK}
        strokeWidth={r * 0.09}
        strokeLinecap="round"
      />
    </g>
  );
}

export function Kid({
  cm,
  heads,
  hair,
  top,
  bottom,
  skin = "#f0c39c",
  skirt,
  pose = "down",
}: KidProps) {
  const r = cm / heads / 2;
  const w = cm * 0.46;
  const pad = r * 0.5;
  const c = w / 2;
  const headY = r;
  const shoulder = r * 1.95;
  const hip = shoulder + (cm - shoulder) * 0.5;
  const sw = cm * 0.115;
  const hw = cm * 0.13;
  const limb = cm * 0.062;
  const arm = (cm - shoulder) * 0.42;

  const down = (s: number) =>
    `M${c + s * sw * 0.85} ${shoulder + limb * 0.7} L${c + s * (sw + arm * 0.2)} ${shoulder + arm}`;
  const wave = `M${c + sw * 0.85} ${shoulder + limb * 0.7} L${c + sw + arm * 0.55} ${shoulder + limb * 0.4} L${c + sw + arm * 0.72} ${shoulder - arm * 0.62}`;
  const measure = `M${c + sw * 0.85} ${shoulder + limb * 0.7} L${c + r * 2} ${headY - r * 0.1} L${c + r * 0.5} ${-r * 0.02}`;
  const right = pose === "wave" ? wave : pose === "measure" ? measure : down(1);

  return (
    <svg
      viewBox={`0 ${-pad} ${w} ${cm + pad}`}
      style={{
        width: `calc(var(--cm) * ${w})`,
        height: `calc(var(--cm) * ${cm + pad})`,
      }}
      className="block shrink-0 overflow-visible"
      aria-hidden
    >
      {[-1, 1].map((s) => (
        <g key={s}>
          <path
            d={`M${c + s * hw * 0.52} ${hip} V${cm - limb * 0.6}`}
            stroke={skin}
            strokeWidth={limb * 1.15}
          />
          <path
            d={`M${c + s * hw * 0.52 - limb * 0.75} ${cm} v${-limb * 0.55} q0 ${-limb * 0.6} ${limb * 0.75} ${-limb * 0.6} q${limb * 0.75} 0 ${limb * 0.75} ${limb * 0.6} v${limb * 0.55} Z`}
            fill={INK}
          />
        </g>
      ))}
      {pose !== "measure" && (
        <path
          d={right}
          fill="none"
          stroke={skin}
          strokeWidth={limb}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      <path d={down(-1)} fill="none" stroke={skin} strokeWidth={limb} strokeLinecap="round" />
      {skirt ? (
        <path
          d={`M${c - sw} ${hip - cm * 0.09} H${c + sw} L${c + hw * 1.5} ${hip + cm * 0.12} H${c - hw * 1.5} Z`}
          fill={bottom}
        />
      ) : (
        <path
          d={`M${c - hw} ${hip - cm * 0.07} H${c + hw} L${c + hw * 1.08} ${hip + cm * 0.1} H${c + hw * 0.08} L${c} ${hip + cm * 0.03} L${c - hw * 0.08} ${hip + cm * 0.1} H${c - hw * 1.08} Z`}
          fill={bottom}
        />
      )}
      <path
        d={`M${c - sw * 0.6} ${shoulder - limb * 0.15} H${c + sw * 0.6} Q${c + sw * 1.15} ${shoulder} ${c + sw * 1.35} ${shoulder + limb * 1.5} L${c + hw} ${shoulder + limb * 1.7} V${hip} H${c - hw} V${shoulder + limb * 1.7} L${c - sw * 1.35} ${shoulder + limb * 1.5} Q${c - sw * 1.15} ${shoulder} ${c - sw * 0.6} ${shoulder - limb * 0.15} Z`}
        fill={top}
      />
      <g transform={`translate(${c} ${headY})`}>
        <Face r={r} hair={hair} skin={skin} />
      </g>
      {pose === "measure" && (
        <path
          d={right}
          fill="none"
          stroke={skin}
          strokeWidth={limb}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

/** Three-month-old on their tummy, about 60cm long. */
export function LyingBaby() {
  return (
    <svg
      viewBox="0 0 62 30"
      style={{ width: "calc(var(--cm) * 62)", height: "calc(var(--cm) * 30)" }}
      className="block shrink-0 overflow-visible"
      aria-hidden
    >
      <rect x="-3" y="28" width="68" height="2.4" rx="1.2" fill="#ffffff" />
      <path d="M46 24 L58 25" stroke="#f0c39c" strokeWidth="5" strokeLinecap="round" />
      <path d="M20 28 Q18 13 32 12 Q50 10 52 28 Z" fill="#ffcd43" />
      <path
        d="M23 20 L17 26 L10 26"
        fill="none"
        stroke="#f0c39c"
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g transform="translate(15 11.5) rotate(-6)">
        <Face r={10} hair="tuft" />
      </g>
    </svg>
  );
}
