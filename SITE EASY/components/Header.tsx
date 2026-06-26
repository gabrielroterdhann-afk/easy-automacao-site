import Image from "next/image";
import { ActionButton } from "./ActionButton";
import { company, navItems, whatsappLink } from "@/data/site";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-easy-deep/95 text-white backdrop-blur">
      <div className="section-shell flex min-h-20 items-center justify-between gap-5">
        <a href="#topo" className="flex items-center gap-3" aria-label="Ir para o topo">
          <Image
            src="/easy-logo-white.png"
            alt="Easy Automação e Consultoria"
            width={260}
            height={54}
            priority
            className="h-8 w-auto sm:h-11"
          />
        </a>

        <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-200 lg:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-white">
              {item.label}
            </a>
          ))}
        </nav>

        <ActionButton
          href={whatsappLink(company.whatsappMessage)}
          variant="light"
          className="min-h-10 px-3 py-2 text-xs sm:min-h-12 sm:px-5 sm:py-3 sm:text-sm"
        >
          WhatsApp
        </ActionButton>
      </div>
    </header>
  );
}
