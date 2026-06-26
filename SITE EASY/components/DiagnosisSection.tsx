import { ActionButton } from "./ActionButton";
import { whatsappLink } from "@/data/site";

export function DiagnosisSection() {
  return (
    <section id="diagnostico" className="bg-easy-navy py-16 text-white sm:py-20">
      <div className="section-shell grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
        <div className="max-w-3xl">
          <p className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-slate-300">
            Diagnóstico
          </p>
          <h2 className="text-3xl font-black leading-tight sm:text-4xl">
            Descubra onde sua empresa está perdendo dinheiro por falta de controle.
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-200">
            Um diagnóstico permite identificar gargalos, falhas e pontos cegos da
            operação antes que eles continuem gerando prejuízo.
          </p>
        </div>
        <ActionButton href={whatsappLink()} variant="light" className="w-full sm:w-auto lg:min-w-72">
          Solicitar diagnóstico da operação
        </ActionButton>
      </div>
    </section>
  );
}
