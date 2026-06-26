import { pains } from "@/data/site";
import { SectionHeader } from "./SectionHeader";

export function PainSection() {
  return (
    <section id="dor" className="bg-white py-16 sm:py-20">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Dor operacional"
          title="Sinais de que sua empresa está perdendo controle"
          text="A perda de controle raramente começa com uma crise. Ela aparece em pequenos desvios que viram rotina."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {pains.map((pain, index) => (
            <article
              key={pain}
              className="rounded-lg border border-slate-200 bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:border-easy-blue/40"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-md bg-easy-navy text-sm font-black text-white">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="mt-5 text-base font-semibold leading-7 text-slate-700">{pain}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
