import { Face } from "./Kid";

const rows = [
  { age: "6 เดือน – 1 ปี", kids: 3 },
  { age: "1 – 3 ปี", kids: 5 },
  { age: "3 – 6 ปี", kids: 10 },
];
const hairs = ["short", "bob", "topknot", "pigtails", "tuft"] as const;
const skins = ["#f0c39c", "#d9a47a", "#e8b48a"];

export default function Ratios() {
  return (
    <dl>
      {rows.map(({ age, kids }) => (
        <div
          key={age}
          className="grid items-center gap-x-8 gap-y-2 border-t border-ink/25 py-6 sm:grid-cols-[12rem_1fr]"
        >
          <dt>
            <span className="block font-semibold">{age}</span>
            <span className="text-ink-soft">ครู 1 คน ต่อเด็ก {kids} คน</span>
          </dt>
          <dd aria-hidden className="flex items-end gap-3 sm:gap-5">
            <svg viewBox="-16 -16 32 32" className="w-14 shrink-0 overflow-visible sm:w-20">
              <Face r={12} hair="ponytail" skin="#e8b48a" />
            </svg>
            <span className="flex flex-wrap gap-x-0.5 gap-y-1 sm:gap-x-1">
              {Array.from({ length: kids }, (_, i) => (
                <svg key={i} viewBox="-15 -16 30 30" className="w-9 sm:w-11">
                  <Face
                    r={10}
                    hair={kids === 3 ? (["tuft", "topknot", "tuft"] as const)[i] : hairs[i % 4]}
                    skin={skins[i % 3]}
                  />
                </svg>
              ))}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
