import type { Metadata, Viewport } from "next";
import { Fraunces, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { CartProvider } from "@/components/cart/cart-context";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Brotalia Vita · La sonda que traduce tu sustrato",
    template: "%s · Brotalia Vita",
  },
  description:
    "Sonda de sustrato con pantalla y app que traduce humedad, pH, nutrientes y temperatura en instrucciones claras para tu planta. Edición piloto.",
};

export const viewport: Viewport = {
  themeColor: "#F6F4EF",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body
        suppressHydrationWarning
        className={`${fraunces.variable} ${jakarta.variable} ${jetbrains.variable} flex min-h-screen flex-col font-sans`}
      >
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:bg-ink focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-paper"
        >
          Saltar al contenido
        </a>

        <CartProvider>
          <div className="border-b border-line bg-ink text-paper">
            <div className="shell flex min-h-8 items-center justify-between gap-3 py-2 font-mono text-[8px] uppercase tracking-[0.14em] text-paper/60">
              <p className="truncate">
                <span className="sm:hidden">Edición piloto 001</span>
                <span className="hidden sm:inline">
                  Edición piloto 001 · Envío estimado: marzo de 2027
                </span>
              </p>
              <p className="hidden shrink-0 sm:block">
                Envío gratis en península · 30 días de prueba
              </p>
            </div>
          </div>

          <SiteHeader />

          <main id="contenido" className="flex-1">
            {children}
          </main>

          <SiteFooter />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
