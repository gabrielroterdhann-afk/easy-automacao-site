export function ConsequencesSection() {
  return (
    <section className="bg-slate-100 py-16 sm:py-20">
      <div className="section-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-easy-blue">
            Prejuízo invisível
          </p>
          <h2 className="text-3xl font-black leading-tight text-easy-ink sm:text-4xl">
            A falta de controle não aparece de uma vez. Ela sangra o caixa aos poucos.
          </h2>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-7 shadow-soft">
          <p className="text-lg leading-8 text-slate-600">
            Pequenas falhas diárias acumulam prejuízos: retrabalho, horas extras mal
            calculadas, compras erradas, estoque parado, perda de vendas, atendimento
            lento, falhas fiscais e decisões tomadas sem dados.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {["Tempo perdido", "Dinheiro sem rastreio", "Decisão insegura"].map((item) => (
              <span
                key={item}
                className="rounded-md border border-slate-200 bg-slate-50 px-3 py-3 text-sm font-bold text-easy-ink"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
