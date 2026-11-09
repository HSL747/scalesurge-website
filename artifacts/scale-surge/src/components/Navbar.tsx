import { Link, useLocation } from "wouter";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
const logoSvg = `${import.meta.env.BASE_URL}logo.svg`;

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  useEffect(() => setIsMobileMenuOpen(false), [location]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0d0e13]/95 text-[#f4f5f9] backdrop-blur-md">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 md:px-10">
        <Link href="/" aria-label="Scale Surge home" className="group flex items-center gap-3">
          <img src={logoSvg} alt="" className="h-9 w-auto" />
          <span className="text-[1.05rem] font-bold tracking-[-.04em]">Scale Surge</span>
          <span className="hidden border-l border-white/20 pl-3 text-[.66rem] font-semibold uppercase tracking-[.13em] text-white/60 sm:inline">Hampshire</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} aria-current={location === link.href ? "page" : undefined}
              className={cn("relative py-2 text-sm font-medium transition-colors hover:text-primary after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-primary after:transition-transform hover:after:scale-x-100", location === link.href ? "text-primary after:scale-x-100" : "text-white/60")}>
              {link.label}
            </Link>
          ))}
        </nav>

        <Link href="/contact" className="hidden items-center gap-2 rounded border border-white/20 px-4 py-2.5 text-xs font-semibold transition-colors hover:border-primary hover:text-primary md:inline-flex">
          Talk to Henry <ArrowUpRight className="h-4 w-4" />
        </Link>

        <button type="button" className="inline-flex h-11 w-11 items-center justify-center border border-white/30 md:hidden"
          aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMobileMenuOpen} aria-controls="mobile-navigation"
          onClick={() => setIsMobileMenuOpen((open) => !open)}>
          {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {isMobileMenuOpen && (
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="border-t border-white/15 bg-[#0d0e13] px-5 pb-6 pt-3 md:hidden">
          {navLinks.map((link, index) => (
            <Link key={link.href} href={link.href} aria-current={location === link.href ? "page" : undefined}
              className={cn("flex items-center justify-between border-b border-white/10 py-4 text-lg font-semibold", location === link.href ? "text-primary" : "text-foreground")}
              onClick={() => setIsMobileMenuOpen(false)}>
              <span><span className="mr-4 font-mono text-xs text-white/45">0{index + 1}</span>{link.label}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          ))}
          <Link href="/contact" className="mt-5 flex items-center justify-center gap-2 bg-primary px-5 py-3 font-bold text-primary-foreground" onClick={() => setIsMobileMenuOpen(false)}>
            Talk to Henry <ArrowUpRight className="h-4 w-4" />
          </Link>
        </nav>
      )}
    </header>
  );
}
