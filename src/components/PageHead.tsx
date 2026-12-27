import type { ReactNode } from "react";
import { Kid, type KidProps } from "./Kid";

export default function PageHead({
  title,
  children,
  kid,
}: {
  title: string;
  children: ReactNode;
  kid: KidProps;
}) {
  return (
    <section className="chart border-b-[14px] border-floor bg-wall">
      <div className="wrap flex items-end justify-between gap-6">
        <div className="max-w-2xl py-12 md:py-20">
          <h1 className="text-4xl md:text-6xl">{title}</h1>
          <p className="mt-4 text-lg md:text-xl">{children}</p>
        </div>
        <div className="hidden shrink-0 sm:block md:mr-16">
          <Kid {...kid} />
        </div>
      </div>
    </section>
  );
}
