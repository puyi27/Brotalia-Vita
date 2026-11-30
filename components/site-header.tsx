"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, ShoppingBag, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BrotaliaLogo } from "@/components/brotalia-logo";
import { useCart } from "@/components/cart/cart-context";
import { cn } from "@/lib/utils";

const links = [
  { label: "Cómo funciona", href: "/#como-funciona" },
  { label: "Demo en vivo", href: "/demo" },
  { label: "Especificaciones", href: "/#especificaciones" },
  { label: "Precios", href: "/#precios" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { count, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-sm">
      <div className="shell flex h-[68px] items-center justify-between gap-6">
        <Link href="/" aria-label="Brotalia, inicio" className="shrink-0">
          <BrotaliaLogo size="sm" />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Principal">
          {links.map((link) => {
            const active = link.href === "/demo" && pathname.startsWith("/demo");
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative py-2 text-[13px] text-ink/70 transition-colors hover:text-ink",
                  active && "text-ink",
                )}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 -bottom-px h-px bg-ink transition-opacity",
                    active ? "opacity-100" : "opacity-0",
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={openCart}
            aria-label={`Abrir tu reserva, ${count} productos`}
            className="flex items-center gap-2.5 border border-ink/20 px-3 py-2.5 transition-colors hover:border-ink/50 hover:bg-surface/60"
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.14em] sm:inline">
              Reserva
            </span>
            <span className="grid h-5 min-w-5 place-items-center bg-ink px-1 font-mono text-[10px] leading-none text-paper">
              {count}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            className="flex h-[42px] w-[42px] items-center justify-center border border-ink/20 transition-colors hover:border-ink/50 lg:hidden"
          >
            {menuOpen ? (
              <X className="h-4 w-4" strokeWidth={1.5} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen ? (
          <motion.div
            id="mobile-nav"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line bg-paper lg:hidden"
          >
            <nav
              className="shell flex max-h-[calc(100svh-68px)] flex-col overflow-y-auto py-2"
              aria-label="Menú móvil"
            >
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-line/70 py-4 font-serif text-xl text-ink last:border-b-0"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/#precios"
                onClick={() => setMenuOpen(false)}
                className="my-4 inline-flex items-center justify-center bg-ink px-5 py-3.5 font-mono text-[10px] uppercase tracking-[0.14em] text-paper"
              >
                Reservar desde 59,99 €
              </Link>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
