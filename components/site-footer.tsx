import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { BrotaliaLogo } from "@/components/brotalia-logo";

const productLinks = [
  { label: "Cómo funciona", href: "/#como-funciona" },
  { label: "Simulador en vivo", href: "/demo" },
  { label: "Especificaciones", href: "/#especificaciones" },
  { label: "Tienda y packs", href: "/#precios" },
];

const legalLinks = [
  { label: "Privacidad", href: "/legal#privacidad" },
  { label: "Términos de reserva", href: "/legal#terminos" },
  { label: "Cookies", href: "/legal#cookies" },
];

export function SiteFooter() {
  return (
    <footer className="bg-ink text-paper">
      <div className="shell grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_0.9fr_0.9fr_1.1fr] lg:gap-10 lg:py-20">
        <div>
          <BrotaliaLogo tone="paper" size="md" />
          <p className="mt-6 max-w-[280px] text-[13px] leading-relaxed text-paper/65">
            Una sonda de sustrato con pantalla y una app que traduce los datos
            al cuidado real de cada planta. Edición piloto diseñada y
            ensamblada en España.
          </p>
          <p className="mt-6 font-mono text-[9px] uppercase tracking-[0.18em] text-paper/40">
            Valencia · Lote 001 · 2026
          </p>
        </div>

        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-paper/40">
            Producto
          </p>
          <ul className="mt-4 space-y-3">
            {productLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex items-center gap-1 text-[13px] text-paper/75 transition-colors hover:text-paper"
                >
                  {link.label}
                  <ArrowUpRight className="h-3 w-3 opacity-50" strokeWidth={1.5} />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-paper/40">
            Legal
          </p>
          <ul className="mt-4 space-y-3">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-[13px] text-paper/75 transition-colors hover:text-paper"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/legal"
                className="text-[13px] text-paper/75 transition-colors hover:text-paper"
              >
                Aviso de proyecto piloto
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-paper/40">
            Hoja de ruta
          </p>
          <p className="mt-4 text-[13px] leading-relaxed text-paper/65">
            Ampliación del catálogo de especies, fabricación por inyección y un
            módulo de autorriego que se conecta al mismo cuerpo.
          </p>
          <p className="mt-5 border-t border-paper/15 pt-4 font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-paper/35">
            2027 · más especies
            <br />
            2028 · carcasa inyectada
            <br />
            Después · autorriego
          </p>
        </div>
      </div>

      <div className="border-t border-paper/15">
        <div className="shell flex flex-col gap-2 py-5 font-mono text-[9px] uppercase tracking-[0.14em] text-paper/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Brotalia · Proyecto piloto, no es una tienda activa</p>
          <p>Hecho con calma en España</p>
        </div>
      </div>
    </footer>
  );
}
