"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import logoviejoDark from "../../public/logoViejoDark.png";
import logoviejoLigth from "../../public/logoViejoLigth.png";
import { navegacion } from "@/src/data/estudio";
import ThemeToggle from "./Themetoggle";

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMenuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--surface)]/95 backdrop-blur-md">
      <div className="shell flex items-center justify-between gap-4 py-3">
        <Link href="/" className="shrink-0">
          <Image
            src={logoviejoLigth}
            alt="SNS Abogados"
            width={120}
            height={160}
            className="h-auto w-14 sm:w-16 dark:hidden"
          />
          <Image
            src={logoviejoDark}
            alt="SNS Abogados"
            width={120}
            height={160}
            className="hidden h-auto w-14 sm:w-16 dark:block"
          />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Principal">
          {navegacion.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`border-b pb-1 text-[0.75rem] font-semibold tracking-[0.16em] uppercase transition-colors ${
                  active
                    ? "border-[var(--ink)] text-[var(--ink)]"
                    : "border-transparent text-[var(--ink-soft)] hover:text-[var(--ink)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <ThemeToggle />
          <Link href="/Consulta" className="btn btn-primary">
            Consulta
          </Link>
        </nav>

        <div className="flex items-center gap-3 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center border border-[var(--line)] text-[var(--ink)]"
            aria-expanded={isMenuOpen}
            aria-controls="menu-movil"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            <span className="sr-only">{isMenuOpen ? "Cerrar menú" : "Abrir menú"}</span>
          </button>
        </div>
      </div>

      {isMenuOpen ? (
        <nav id="menu-movil" className="border-t border-[var(--line)] lg:hidden" aria-label="Principal">
          <div className="shell flex flex-col py-2">
            {navegacion.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`border-b border-[var(--line)] py-4 text-[0.8rem] font-semibold tracking-[0.16em] uppercase ${
                    active ? "text-[var(--ink)]" : "text-[var(--ink-soft)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link href="/Consulta" className="btn btn-primary my-4">
              Solicitar Consulta
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
