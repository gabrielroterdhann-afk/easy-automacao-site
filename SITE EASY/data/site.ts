export const company = {
  name: "Easy Automação e Consultoria",
  shortName: "Easy Automação",
  cnpj: "18.065.836/0001-30",
  phoneDisplay: "91 8828-0313",
  whatsappNumber: "559188280313",
  email: "max@easyautomacao.com",
  instagram: "@easyautomacao_",
  instagramUrl: "https://www.instagram.com/easyautomacao_/",
  diagnosisMessage: "Olá, quero solicitar um diagnóstico da operação da minha empresa.",
  whatsappMessage: "Olá, quero falar com a Easy sobre automação e controle da minha empresa."
};

export const whatsappLink = (message = company.diagnosisMessage) =>
  `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const navItems = [
  { label: "Dor", href: "#dor" },
  { label: "Solução", href: "#solucao" },
  { label: "Transformação", href: "#transformacao" },
  { label: "Diagnóstico", href: "#diagnostico" },
  { label: "Contato", href: "#contato" }
];

export const pains = [
  "Você depende de planilhas, cadernos ou WhatsApp para controlar a operação.",
  "Seu financeiro não mostra a realidade com segurança.",
  "Seu estoque não bate com o que está registrado.",
  "Você só descobre problemas quando eles já viraram prejuízo.",
  "Os horários da equipe geram dúvidas, retrabalho ou risco trabalhista.",
  "As informações ficam na memória dos funcionários.",
  "Você não consegue se afastar da operação sem que tudo dependa de você."
];

export const solutions = [
  {
    title: "Controle de ponto",
    symptom: "Quando a jornada vira dúvida ou risco",
    text: "Reduza falhas de registro, riscos trabalhistas e inconsistências na jornada."
  },
  {
    title: "Gestão empresarial",
    symptom: "Quando vendas, estoque e financeiro não batem",
    text: "Integre vendas, estoque, financeiro e relatórios em uma operação mais confiável."
  },
  {
    title: "Consultoria e processos",
    symptom: "Quando a operação depende de improviso",
    text: "Transforme ferramentas soltas em rotina, responsáveis, indicadores e controle real."
  },
  {
    title: "Soluções personalizadas",
    symptom: "Quando a ferramenta pronta não acompanha sua rotina",
    text: "Ajuste automações, integrações e fluxos conforme a necessidade da sua operação."
  }
];

export const heroSignals = [
  "Financeiro sem retrato fiel do caixa",
  "Estoque, vendas e equipe trabalhando separados",
  "Problemas percebidos só depois do prejuízo"
];

export const diagnosisSteps = [
  "Mapeamos onde a operação perde tempo, dinheiro e informação.",
  "Priorizamos controles que reduzem retrabalho e falhas invisíveis.",
  "Indicamos sistemas, integrações e automações conforme a realidade da empresa."
];

export const beforeItems = [
  "Operação manual",
  "Informações espalhadas",
  "Decisões no achismo",
  "Dependência de funcionários específicos",
  "Problemas descobertos tarde"
];

export const afterItems = [
  "Processos claros",
  "Dados centralizados",
  "Relatórios confiáveis",
  "Menos retrabalho",
  "Gestão com previsibilidade"
];
