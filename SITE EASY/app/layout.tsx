import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Easy Automação e Consultoria | Controle, Gestão e Automação Empresarial",
  description:
    "Empresas sem controle perdem dinheiro todos os dias. A Easy ajuda sua empresa a organizar processos, automatizar rotinas e tomar decisões com dados confiáveis.",
  openGraph: {
    title: "Easy Automação e Consultoria | Controle, Gestão e Automação Empresarial",
    description:
      "Organize processos, automatize rotinas e tome decisões com dados confiáveis.",
    type: "website",
    locale: "pt_BR"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
