import { solutions } from "@/data/site";
import { SectionHeader } from "./SectionHeader";

export function SolutionSection() {
  return (
    <section id="solucao" className="bg-white py-16 sm:py-20">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Solução"
          title="A Easy transforma desorganização em controle operacional."
          text="Mapeamos os pontos cegos da sua empresa, estruturamos processos, implantamos automações e integramos informações para que você tenha dados confiáveis para decidir."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {solutions.map((solution) => (
            <article
              key={solution.title}
              className="rounded-lg border border-slate-200 bg-slate-50 p-7 shadow-soft"
            >
              <div className="mb-5 h-1 w-16 rounded-full bg-easy-blue" />
              <p className="mb-3 text-xs font-black uppercase tracking-[0.14em] text-easy-blue">
                {solution.symptom}
              </p>
              <h3 className="text-xl font-black text-easy-ink">{solution.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{solution.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
