import Image from "next/image";
import { company } from "@/data/site";

export function Footer() {
  return (
    <footer id="contato" className="bg-easy-deep py-12 text-white">
      <div className="section-shell grid gap-8 md:grid-cols-[1fr_1.1fr] md:items-center">
        <div>
          <Image
            src="/easy-logo-white.png"
            alt={company.name}
            width={270}
            height={56}
            className="h-10 w-auto"
          />
          <p className="mt-4 text-sm text-slate-300">
            Controle, gestão e automação empresarial para decisões mais seguras.
          </p>
        </div>
        <address className="grid gap-2 text-sm not-italic text-slate-200 sm:grid-cols-2">
          <span>{company.name}</span>
          <span>CNPJ: {company.cnpj}</span>
          <span>Telefone/WhatsApp: {company.phoneDisplay}</span>
          <a href={`mailto:${company.email}`} className="hover:text-white">
            E-mail: {company.email}
          </a>
          <a href={company.instagramUrl} className="hover:text-white">
            Instagram: {company.instagram}
          </a>
        </address>
      </div>
    </footer>
  );
}
