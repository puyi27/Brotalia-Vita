"use client";

import { Check, ChevronDown, Send } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { SectionLabel } from "@/components/ui/section-label";

const channels = [
  {
    label: "Online",
    detail:
      "Reserva en esta página. El cobro llega al confirmar stock, no ahora, y el envío sale en 48 horas.",
  },
  {
    label: "Viveros",
    detail:
      "Expositor de mostrador con una unidad encendida, cartelería A5 y una guía de sustratos por especie.",
  },
  {
    label: "Lista de pruebas",
    detail:
      "Sesiones de 20 minutos en Valencia. Puedes traer tu planta o usar una de las nuestras.",
  },
];

export function Distribution() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    profile: "particular",
    city: "",
    message: "",
    privacy: false,
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  const reset = () => {
    setSent(false);
    setForm({
      name: "",
      email: "",
      profile: "particular",
      city: "",
      message: "",
      privacy: false,
    });
  };

  return (
    <section id="viveros" className="border-b border-line">
      <div className="shell grid gap-12 py-20 sm:py-28 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <SectionLabel index="06">Dónde encontrarlo</SectionLabel>
          <h2 className="display mt-6 max-w-[430px] text-4xl leading-[1.02] sm:text-5xl">
            Online, y en el vivero de la esquina.
          </h2>
          <p className="mt-6 max-w-[430px] text-[15px] leading-relaxed text-ink/65">
            El lote piloto se vende aquí, sin intermediarios. A partir de la
            segunda tanda, Brotalia Vita estará en viveros y centros de
            jardinería con un expositor de mostrador: una unidad clavada en una
            maceta para que puedas tocar la pantalla antes de comprar.
          </p>

          <ul className="mt-8 border-t border-line">
            {channels.map((channel, index) => (
              <li
                key={channel.label}
                className="flex gap-5 border-b border-line py-4"
              >
                <span className="pt-0.5 font-mono text-[9px] text-ink/30">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="text-[13px] font-medium">{channel.label}</p>
                  <p className="mt-1 max-w-[360px] text-[12px] leading-relaxed text-ink/55">
                    {channel.detail}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <div className="border border-line bg-surface/70 p-6 sm:p-8">
            {sent ? (
              <div className="flex flex-col items-start">
                <div className="grid h-11 w-11 place-items-center border border-ink/20">
                  <Check className="h-5 w-5" strokeWidth={1.5} />
                </div>
                <h3 className="mt-5 font-serif text-3xl">
                  Solicitud registrada.
                </h3>
                <p className="mt-3 max-w-[420px] text-sm leading-relaxed text-ink/65">
                  Te escribimos a{" "}
                  <span className="text-ink">{form.email}</span> en un máximo de
                  48 horas laborables. Si es un vivero, preparamos una unidad de
                  demostración y cartelería para el mostrador.
                </p>
                <p className="mt-4 border-l-2 border-sprout pl-3 text-xs leading-relaxed text-ink/45">
                  Formulario de demostración: los datos no se han enviado a
                  ningún servidor.
                </p>
                <button
                  type="button"
                  onClick={reset}
                  className="btn-ghost mt-6"
                >
                  Enviar otra solicitud
                </button>
              </div>
            ) : (
              <>
                <p className="eyebrow">Viveros y lista de pruebas</p>
                <h3 className="mt-3 font-serif text-3xl">
                  Pide un expositor o prueba la sonda.
                </h3>
                <p className="mt-3 max-w-[430px] text-[13px] leading-relaxed text-ink/55">
                  Cuéntanos quién eres y qué necesitas. Respondemos una persona,
                  no un formulario automático.
                </p>

                <form onSubmit={handleSubmit} className="mt-7 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="eyebrow block">
                      Nombre
                    </label>
                    <input
                      id="contact-name"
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
                      className="mt-1 w-full border-0 border-b border-line bg-transparent px-0 py-2.5 text-sm placeholder:text-ink/30 focus:border-ink focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="eyebrow block">
                      Email
                    </label>
                    <input
                      id="contact-email"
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
                      className="mt-1 w-full border-0 border-b border-line bg-transparent px-0 py-2.5 text-sm placeholder:text-ink/30 focus:border-ink focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-profile" className="eyebrow block">
                      Soy
                    </label>
                    <div className="relative mt-1">
                      <select
                        id="contact-profile"
                        name="profile"
                        value={form.profile}
                        onChange={(event) =>
                          setForm((current) => ({
                            ...current,
                            profile: event.target.value,
                          }))
                        }
                        className="w-full appearance-none border-0 border-b border-line bg-transparent px-0 py-2.5 pr-8 text-sm focus:border-ink focus:outline-none"
                      >
                        <option value="particular">Particular</option>
                        <option value="vivero">Vivero o centro de jardinería</option>
                        <option value="tienda">Tienda o estudio</option>
                        <option value="prensa">Prensa</option>
                      </select>
                      <ChevronDown
                        className="pointer-events-none absolute right-1 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink/40"
                        strokeWidth={1.5}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-city" className="eyebrow block">
                      Ciudad
                    </label>
                    <input
                      id="contact-city"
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
                      className="mt-1 w-full border-0 border-b border-line bg-transparent px-0 py-2.5 text-sm placeholder:text-ink/30 focus:border-ink focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="contact-message" className="eyebrow block">
                      Qué tienes en mente
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={3}
                      value={form.message}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          message: event.target.value,
                        }))
                      }
                      placeholder="Trabajo con monstera, calathea y helechos. Me interesa un expositor con tres macetas de muestra."
                      className="mt-1 w-full resize-none border border-line bg-paper px-3 py-2.5 text-sm placeholder:text-ink/30 focus:border-ink focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="flex cursor-pointer items-start gap-2.5 text-[11px] leading-relaxed text-ink/50">
                      <input
                        type="checkbox"
                        required
                        checked={form.privacy}
                        onChange={(event) =>
                          setForm((current) => ({
                            ...current,
                            privacy: event.target.checked,
                          }))
                        }
                        className="mt-0.5 h-3.5 w-3.5 accent-[#153B27]"
                      />
                      <span>
                        He leído la{" "}
                        <Link
                          href="/legal#privacidad"
                          className="text-ink underline decoration-line underline-offset-2 hover:decoration-ink"
                        >
                          política de privacidad
                        </Link>{" "}
                        de la demo.
                      </span>
                    </label>
                  </div>

                  <div className="sm:col-span-2">
                    <button type="submit" className="btn-primary w-full sm:w-auto">
                      Enviar solicitud
                      <Send className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </button>
                    <p className="mt-3 font-mono text-[8px] uppercase leading-relaxed tracking-[0.08em] text-ink/30">
                      Demostración: no se envía ningún dato a un servidor
                    </p>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
