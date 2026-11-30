import { SectionLabel } from "@/components/ui/section-label";

const specs = [
  {
    label: "Sonda",
    value:
      "Capacitiva y anticorrosión. Sin electrodos metálicos en contacto con la tierra: mide el agua por cambio de capacidad, no por oxidación del metal.",
  },
  {
    label: "Sensor combinado",
    value:
      "pH y conductividad (nutrientes) más temperatura del sustrato. Calibración de fábrica y compensación térmica de la lectura.",
  },
  {
    label: "Control",
    value:
      "ESP32 con Wi-Fi 2,4 GHz y Bluetooth Low Energy 5.0. Guarda 7 días de lecturas en local si se cae la red.",
  },
  {
    label: "Pantalla",
    value:
      "OLED monocroma de bajo consumo. Siempre visible desde fuera de la maceta, sin abrir el móvil.",
  },
  {
    label: "Alimentación",
    value:
      "Batería LiPo de 1.200 mAh y carga por USB-C. Entre 6 y 8 semanas por carga con lectura cada 30 minutos.",
  },
  {
    label: "Carcasa",
    value:
      "Estanca IP54, impresa en 3D en PLA mate. Edición piloto; la producción final será por inyección.",
  },
  {
    label: "Medidas",
    value:
      "148 × 38 × 26 mm. 96 g. Sonda de 11 cm. Maceta recomendada: 18–26 cm de diámetro.",
  },
  {
    label: "App",
    value:
      "iOS y Android. BLE para la lectura directa, Wi-Fi para historial y alertas cuando no estás en casa.",
  },
];

const packageItems = [
  "Dispositivo Brotalia Vita, con la pantalla ya encendida",
  "Funda estanca protectora para la sonda",
  "Cable USB-C de 50 cm",
  "Guía rápida impresa con QR al simulador",
  "Caja compacta de cartón reciclado con espuma protectora",
];

export function Specs() {
  return (
    <section
      id="especificaciones"
      className="border-b border-line bg-surface/40"
    >
      <div className="shell py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <SectionLabel index="03">Ingeniería</SectionLabel>
            <h2 className="display mt-6 max-w-[320px] text-4xl leading-[1.02] sm:text-5xl">
              Lo que hay dentro, sin adornos.
            </h2>
            <p className="mt-6 max-w-[330px] text-[15px] leading-relaxed text-ink/65">
              Componentes de catálogo, ensamblaje sencillo y una carcasa que se
              puede abrir. La edición piloto se imprime en 3D en lotes de 50
              unidades.
            </p>

            <div className="mt-8 border-l border-ink/20 pl-4">
              <p className="eyebrow">Aviso honesto</p>
              <p className="mt-2 max-w-[300px] text-xs leading-relaxed text-ink/55">
                La autonomía depende del intervalo de lectura y de la cobertura
                Wi-Fi. Con BLE y una lectura cada 30 minutos, la media real es
                de 6 a 8 semanas. No hemos redondeado hacia arriba.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <dl className="border-t border-line">
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="grid gap-2 border-b border-line py-4 sm:grid-cols-[150px_1fr] sm:gap-6"
                >
                  <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink/45 sm:pt-1">
                    {spec.label}
                  </dt>
                  <dd className="text-[13px] leading-relaxed text-ink/75">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-16 grid gap-10 border-t border-line pt-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <p className="eyebrow">Contenido del paquete</p>
            <h3 className="display mt-4 max-w-[320px] text-3xl leading-tight sm:text-4xl">
              Una caja pequeña, sin relleno de plástico.
            </h3>
            <p className="mt-5 max-w-[330px] text-[13px] leading-relaxed text-ink/60">
              El dispositivo sale con la batería a media carga y la pantalla
              probada. La funda va aparte para que puedas limpiar la sonda sin
              mojar la electrónica.
            </p>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <ol className="border-t border-line">
              {packageItems.map((item, index) => (
                <li
                  key={item}
                  className="flex items-baseline gap-5 border-b border-line py-4"
                >
                  <span className="font-mono text-[9px] tracking-[0.16em] text-ink/35">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[13px] leading-relaxed text-ink/75">
                    {item}
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-4 font-mono text-[8px] uppercase leading-relaxed tracking-[0.14em] text-ink/35">
              Cartón reciclado · espuma protectora · instrucciones en castellano
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
