import Image from "next/image";
import { ActionButton } from "./ActionButton";
import { company, diagnosisSteps, heroSignals, whatsappLink } from "@/data/site";

export function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden bg-easy-deep text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,rgba(6,41,217,0.34),transparent_32%),linear-gradient(135deg,#041027_0%,#07152f_52%,#0f172a_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-px metal-line" />

      <div className="section-shell relative grid min-h-[calc(100svh-80px)] items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
        <div className="max-w-3xl">
          <p className="mb-5 inline-flex rounded-md border border-white/[0.18] bg-white/[0.08] px-3 py-2 text-xs font-bold uppercase tracking-[0.16em] text-slate-200">
            Se sua empresa cresceu, o improviso começou a custar caro
          </p>
          <h1 className="text-4xl font-black leading-[1.03] text-white sm:text-5xl lg:text-6xl">
            Empresas sem controle perdem dinheiro todos os dias.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
            A Easy ajuda negócios a organizarem sua operação, automatizarem processos
            e reduzirem prejuízos invisíveis causados por falhas, retrabalho e decisões
            no escuro.
          </p>

          <ul className="mt-6 grid gap-3 text-sm font-semibold text-slate-100 sm:grid-cols-3">
            {heroSignals.map((signal) => (
              <li key={signal} className="rounded-md border border-white/[0.12] bg-white/[0.08] p-3">
                {signal}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <ActionButton href={whatsappLink()} className="sm:min-w-64">
              Solicitar diagnóstico da operação
            </ActionButton>
            <ActionButton
              href={whatsappLink(company.whatsappMessage)}
              variant="light"
              className="sm:min-w-56"
            >
              Falar com a Easy no WhatsApp
            </ActionButton>
          </div>
          <p className="mt-6 text-sm font-medium text-slate-300">
            Automação, gestão e consultoria para empresas que querem crescer com controle.
          </p>
        </div>

        <aside className="relative rounded-lg border border-white/[0.12] bg-white/[0.07] p-5 shadow-soft backdrop-blur">
          <div className="rounded-md bg-white px-5 py-4">
            <Image
              src="/easy-logo-blue.png"
              alt={company.name}
              width={950}
              height={235}
              priority
              className="h-auto w-full"
            />
          </div>
          <div className="mt-6 rounded-md border border-white/[0.12] bg-easy-deep/70 p-5">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-slate-300">
              Diagnóstico operacional
            </p>
            <h2 className="mt-3 text-2xl font-black leading-tight text-white">
              Encontre os pontos cegos antes que eles virem prejuízo.
            </h2>
            <ul className="mt-5 space-y-4">
              {diagnosisSteps.map((step) => (
                <li key={step} className="flex gap-3 text-sm leading-6 text-slate-200">
                  <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-easy-blue" />
                  {step}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-5 grid grid-cols-3 gap-3 text-center">
            {["Controle", "Dados", "Decisão"].map((item) => (
              <div key={item} className="rounded-md border border-white/[0.12] bg-white/[0.08] px-2 py-3">
                <p className="text-xs font-bold text-white sm:text-sm">{item}</p>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
