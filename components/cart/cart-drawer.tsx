"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  Check,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { useCart } from "@/components/cart/cart-context";
import { PILOT_TOTAL } from "@/lib/catalog";
import { formatCurrency } from "@/lib/format";

type Step = "cart" | "details" | "done";

interface OrderSnapshot {
  founderLabel: string;
  email: string;
  name: string;
  totalCents: number;
  unitCount: number;
  lines: { name: string; quantity: number; totalCents: number }[];
}

const stepTitles: Record<Step, string> = {
  cart: "Tu reserva",
  details: "Datos de reserva",
  done: "Reserva confirmada",
};

export function CartDrawer() {
  const {
    isOpen,
    lines,
    count,
    totalCents,
    closeCart,
    setQuantity,
    removeItem,
    clearCart,
    completeReservation,
    reserved,
  } = useCart();

  const [step, setStep] = useState<Step>("cart");
  const [order, setOrder] = useState<OrderSnapshot | null>(null);
  const [form, setForm] = useState({ name: "", email: "", city: "" });
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  const handleClose = useCallback(() => {
    closeCart();
    setStep("cart");
    setOrder(null);
  }, [closeCart]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => closeRef.current?.focus(), 80);

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") handleClose();
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(timer);
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, handleClose]);

  const unitCount = lines.reduce((total, line) => total + line.units, 0);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (lines.length === 0) return;

    const units = lines.reduce((total, line) => total + line.units, 0);
    const firstFounder = Math.min(reserved + 1, PILOT_TOTAL);
    const lastFounder = Math.max(firstFounder, PILOT_TOTAL + 1 - units);
    const start =
      firstFounder +
      Math.floor(Math.random() * Math.max(1, lastFounder - firstFounder + 1));
    const founderLabel =
      units > 1
        ? `${start}–${Math.min(PILOT_TOTAL, start + units - 1)}`
        : `${start}`;

    setOrder({
      founderLabel,
      email: form.email.trim(),
      name: form.name.trim(),
      totalCents,
      unitCount: units,
      lines: lines.map((line) => ({
        name: line.product.name,
        quantity: line.quantity,
        totalCents: line.totalCents,
      })),
    });

    completeReservation(units);
    clearCart();
    setStep("done");
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <>
          <motion.button
            type="button"
            aria-label="Cerrar tu reserva"
            onClick={handleClose}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[75] cursor-default bg-ink/35 backdrop-blur-[1.5px]"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            initial={reduce ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={reduce ? undefined : { x: "100%" }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 z-[80] flex w-full max-w-[460px] flex-col bg-paper pb-[env(safe-area-inset-bottom)] shadow-[-20px_0_60px_-30px_rgba(21,59,39,0.35)]"
          >
            <div className="flex items-start justify-between border-b border-line px-5 py-4 sm:px-6">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink/40">
                  {step === "done"
                    ? "Lote piloto 001"
                    : step === "details"
                      ? "Paso 2 de 2"
                      : "Paso 1 de 2"}
                </p>
                <h2 id="cart-title" className="mt-1 font-serif text-2xl">
                  {stepTitles[step]}
                </h2>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={handleClose}
                aria-label="Cerrar reserva"
                className="grid h-9 w-9 place-items-center border border-line transition-colors hover:border-ink"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="quiet-scroll flex-1 overflow-y-auto px-5 py-6 sm:px-6">
              <AnimatePresence mode="wait" initial={false}>
                {step === "cart" ? (
                  <motion.div
                    key="cart"
                    initial={reduce ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={reduce ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    {lines.length === 0 ? (
                      <div className="flex flex-col items-center py-14 text-center">
                        <div className="grid h-12 w-12 place-items-center border border-line">
                          <ShoppingBag
                            className="h-5 w-5 text-ink/60"
                            strokeWidth={1.25}
                          />
                        </div>
                        <h3 className="mt-6 font-serif text-2xl">
                          Todavía no hay nada aquí.
                        </h3>
                        <p className="mt-2 max-w-[270px] text-sm leading-relaxed text-ink/60">
                          Elige una unidad o un pack. No se cobra nada hasta
                          confirmar el envío.
                        </p>
                        <Link
                          href="/#precios"
                          onClick={handleClose}
                          className="btn-primary mt-7"
                        >
                          Ver packs y precios
                        </Link>
                      </div>
                    ) : (
                      <>
                        <ul className="divide-y divide-line border-y border-line">
                          {lines.map((line) => (
                            <li key={line.product.id} className="py-5">
                              <div className="flex justify-between gap-4">
                                <div>
                                  <p className="font-serif text-lg leading-tight">
                                    {line.product.name}
                                  </p>
                                  <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-ink/45">
                                    {line.product.units}{" "}
                                    {line.product.units === 1
                                      ? "dispositivo"
                                      : "dispositivos"}{" "}
                                    · 3 meses Premium
                                  </p>
                                </div>
                                <div className="text-right">
                                  <p className="font-mono text-sm">
                                    {formatCurrency(line.totalCents)}
                                  </p>
                                </div>
                              </div>

                              <div className="mt-4 flex items-center justify-between">
                                <div className="flex items-center border border-line">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setQuantity(
                                        line.product.id,
                                        line.quantity - 1,
                                      )
                                    }
                                    aria-label={`Quitar una unidad de ${line.product.name}`}
                                    className="grid h-9 w-9 place-items-center transition-colors hover:bg-surface sm:h-8 sm:w-8"
                                  >
                                    <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
                                  </button>
                                  <span className="w-8 text-center font-mono text-xs">
                                    {line.quantity}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setQuantity(
                                        line.product.id,
                                        line.quantity + 1,
                                      )
                                    }
                                    aria-label={`Añadir una unidad de ${line.product.name}`}
                                    className="grid h-9 w-9 place-items-center transition-colors hover:bg-surface sm:h-8 sm:w-8"
                                  >
                                    <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                                  </button>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => removeItem(line.product.id)}
                                  className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-ink/45 transition-colors hover:text-clay"
                                >
                                  <Trash2 className="h-3 w-3" strokeWidth={1.5} />
                                  Quitar
                                </button>
                              </div>
                            </li>
                          ))}
                        </ul>

                        <dl className="mt-5 space-y-3 text-[13px]">
                          <div className="flex justify-between">
                            <dt className="text-ink/55">Envío península</dt>
                            <dd className="font-mono">Gratis</dd>
                          </div>
                        </dl>

                        <div className="mt-4 flex items-baseline justify-between border-t border-line pt-4">
                          <span className="eyebrow">Total</span>
                          <span className="font-mono text-2xl">
                            {formatCurrency(totalCents)}
                          </span>
                        </div>
                        <p className="mt-1 text-right font-mono text-[9px] uppercase tracking-[0.1em] text-ink/35">
                          IVA incluido
                        </p>

                        <button
                          type="button"
                          onClick={() => setStep("details")}
                          className="btn-primary mt-6 w-full"
                        >
                          Continuar con la reserva
                        </button>
                        <p className="mt-3 text-center font-mono text-[9px] uppercase leading-relaxed tracking-[0.08em] text-ink/40">
                          No se cobra nada ahora. Confirmamos disponibilidad por
                          email.
                        </p>
                      </>
                    )}
                  </motion.div>
                ) : null}

                {step === "details" ? (
                  <motion.div
                    key="details"
                    initial={reduce ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <button
                      type="button"
                      onClick={() => setStep("cart")}
                      className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/50 transition-colors hover:text-ink"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
                      Volver al carrito
                    </button>

                    <h3 className="mt-6 font-serif text-2xl">
                      ¿Dónde te escribimos?
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-ink/60">
                      Solo usamos estos datos para confirmar tu reserva del lote
                      piloto. Sin pago ahora.
                    </p>

                    <form onSubmit={handleSubmit} className="mt-7">
                      <div className="space-y-5">
                        <div>
                          <label
                            htmlFor="reserve-name"
                            className="eyebrow block"
                          >
                            Nombre y apellidos
                          </label>
                          <input
                            id="reserve-name"
                            name="name"
                            required
                            autoComplete="name"
                            value={form.name}
                            onChange={(event) =>
                              setForm((current) => ({
                                ...current,
                                name: event.target.value,
                              }))
                            }
                            placeholder="Ana Ferrer"
                            className="mt-1 w-full border-0 border-b border-line bg-transparent px-0 py-2.5 text-sm text-ink placeholder:text-ink/30 focus:border-ink focus:outline-none focus:ring-0"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="reserve-email"
                            className="eyebrow block"
                          >
                            Email
                          </label>
                          <input
                            id="reserve-email"
                            name="email"
                            type="email"
                            required
                            autoComplete="email"
                            value={form.email}
                            onChange={(event) =>
                              setForm((current) => ({
                                ...current,
                                email: event.target.value,
                              }))
                            }
                            placeholder="ana@correo.es"
                            className="mt-1 w-full border-0 border-b border-line bg-transparent px-0 py-2.5 text-sm text-ink placeholder:text-ink/30 focus:border-ink focus:outline-none focus:ring-0"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="reserve-city"
                            className="eyebrow block"
                          >
                            Ciudad o provincia
                          </label>
                          <input
                            id="reserve-city"
                            name="city"
                            required
                            autoComplete="address-level2"
                            value={form.city}
                            onChange={(event) =>
                              setForm((current) => ({
                                ...current,
                                city: event.target.value,
                              }))
                            }
                            placeholder="Valencia"
                            className="mt-1 w-full border-0 border-b border-line bg-transparent px-0 py-2.5 text-sm text-ink placeholder:text-ink/30 focus:border-ink focus:outline-none focus:ring-0"
                          />
                        </div>
                      </div>

                      <div className="mt-7 border border-line bg-surface/70 px-4 py-3.5">
                        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.08em] text-ink/55">
                          <span>
                            {count} {count === 1 ? "producto" : "productos"} ·{" "}
                            {unitCount}{" "}
                            {unitCount === 1 ? "dispositivo" : "dispositivos"}
                          </span>
                          <span className="text-ink">
                            {formatCurrency(totalCents)}
                          </span>
                        </div>
                        <p className="mt-1.5 text-[11px] leading-relaxed text-ink/50">
                          Incluye 3 meses de app Premium por dispositivo y funda
                          estanca de repuesto.
                        </p>
                      </div>

                      <button type="submit" className="btn-primary mt-6 w-full">
                        Confirmar reserva
                      </button>
                      <p className="mt-3 text-center font-mono text-[9px] uppercase leading-relaxed tracking-[0.08em] text-ink/40">
                        Demostración: no se envía ningún correo ni se cobra nada
                      </p>
                    </form>
                  </motion.div>
                ) : null}

                {step === "done" && order ? (
                  <motion.div
                    key="done"
                    role="status"
                    initial={reduce ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="grid h-11 w-11 place-items-center border border-ink/20">
                      <Check className="h-5 w-5" strokeWidth={1.5} />
                    </div>

                    <h3 className="mt-6 font-serif text-3xl">
                      Reserva registrada.
                    </h3>
                    <p className="mt-3 text-[13px] leading-relaxed text-ink/65">
                      Te escribiremos a{" "}
                      <span className="text-ink">{order.email}</span> para
                      confirmar la disponibilidad del lote piloto y el método de
                      pago. No hay ningún cargo todavía.
                    </p>

                    <div className="mt-6 border border-line bg-surface px-5 py-5">
                      <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink/45">
                        Socio fundador
                      </p>
                      <p className="mt-1 font-mono text-4xl tracking-tight">
                        Nº {order.founderLabel}
                      </p>
                      <p className="mt-2 text-[11px] leading-relaxed text-ink/55">
                        {order.name}, guarda este número: mantiene la prioridad
                        en la siguiente tanda y el acceso preferente al módulo
                        de autorriego.
                      </p>
                    </div>

                    <div className="mt-6 space-y-3 border-t border-line pt-4 text-[13px]">
                      {order.lines.map((line) => (
                        <div
                          key={line.name}
                          className="flex justify-between gap-4"
                        >
                          <span className="text-ink/65">
                            {line.name} × {line.quantity}
                          </span>
                          <span className="font-mono">
                            {formatCurrency(line.totalCents)}
                          </span>
                        </div>
                      ))}
                      <div className="flex justify-between border-t border-line pt-3">
                        <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink/50">
                          Total
                        </span>
                        <span className="font-mono text-lg">
                          {formatCurrency(order.totalCents)}
                        </span>
                      </div>
                    </div>

                    <p className="mt-5 border-l-2 border-sprout pl-3 text-[11px] leading-relaxed text-ink/55">
                      3 meses de Premium incluidos por dispositivo. La reserva
                      se mantiene 14 días; después liberamos las unidades no
                      confirmadas.
                    </p>

                    <button
                      type="button"
                      onClick={handleClose}
                      className="btn-primary mt-6 w-full"
                    >
                      Seguir explorando
                    </button>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
