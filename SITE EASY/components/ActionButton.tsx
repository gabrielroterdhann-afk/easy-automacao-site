import Link from "next/link";

type ActionButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "light";
  className?: string;
};

const variantClasses = {
  primary:
    "bg-easy-blue text-white shadow-glow hover:bg-blue-700 focus-visible:outline-easy-blue",
  secondary:
    "border border-slate-300 bg-white text-easy-ink hover:border-easy-blue hover:text-easy-blue focus-visible:outline-easy-blue",
  light:
    "border border-white/30 bg-white text-easy-navy hover:bg-slate-100 focus-visible:outline-white"
};

export function ActionButton({
  href,
  children,
  variant = "primary",
  className = ""
}: ActionButtonProps) {
  const isExternal = href.startsWith("http");

  return (
    <Link
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className={`inline-flex min-h-12 items-center justify-center rounded-md px-5 py-3 text-center text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${variantClasses[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
