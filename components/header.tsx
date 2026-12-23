import { SITE } from "@/lib/site";
import Image from "next/image";

const links = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <a href="#top" className="flex items-center gap-3">
          <Image src="/logo.webp" alt="" width={40} height={40} unoptimized />
          <span className="text-base font-extrabold text-navy">{SITE.name}</span>
        </a>
        <nav aria-label="Main" className="hidden gap-6 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-semibold text-slate-700 hover:text-brand">
              {link.label}
            </a>
          ))}
        </nav>
        <a href={SITE.portalUrl} className="rounded-md bg-brand px-4 py-2 text-sm font-bold text-white hover:bg-navy">
          Log in
        </a>
      </div>
    </header>
  );
}
