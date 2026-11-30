import { SectionLabel } from "@/components/ui/section-label";

const rows = [
  {
    feature: "Pantalla en la propia maceta",
    vita: "OLED siempre visible",
    iot: "No. Solo en la app",
    analog: "Aguja visible, sin contexto",
  },
  {
    feature: "Traducción por especie y sustrato",
    vita: "5 especies y 4 mezclas",
    iot: "Lecturas básicas, sin contexto",
    analog: "No",
  },
  {
    feature: "Diagnóstico de pH",
    vita: "Sensor de pH integrado",
    iot: "No mide pH",
    analog: "No",
  },
  {
    feature: "Nutrientes",
    vita: "Conductividad en µS/cm",
    iot: "Fertilidad aproximada",
    analog: "No",
  },
  {
    feature: "Resistencia a la oxidación",
    vita: "Sonda capacitiva, sin metal expuesto",
    iot: "Sonda metálica, se oxida con el tiempo",
    analog: "Metal desnudo, se sulfata",
  },
  {
    feature: "Uso sin abrir el móvil",
    vita: "Sí, la orden está en la pantalla",
    iot: "No",
    analog: "Sí, pero sin interpretación",
  },
  {
    feature: "Precio de referencia",
    vita: "59,99 €",
    iot: "15–20 €",
    analog: "5–10 €",
  },
];

export function Comparison() {
  return (
    <section className="border-b border-line">
      <div className="shell py-20 sm:py-28">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionLabel index="04">Comparativa</SectionLabel>
            <h2 className="display mt-6 max-w-[560px] text-4xl leading-[1.02] sm:text-5xl">
              No todo lo que mide decide.
            </h2>
          </div>
          <p className="max-w-[380px] text-[13px] leading-relaxed text-ink/55 lg:col-span-4 lg:col-start-9 lg:pt-2">
            Comparado con lo que hay en el mercado, sin maquillar lo que otros
            hacen bien. Un medidor de aguja sigue siendo útil si solo quieres
            saber si la tierra está húmeda.
          </p>
        </div>

        <p className="mt-8 font-mono text-[8px] uppercase tracking-[0.12em] text-ink/35 lg:hidden">
          Desliza para comparar las tres columnas
        </p>

        <div className="mt-2 overflow-x-auto lg:mt-10">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr>
                <th className="sticky left-0 z-10 w-[27%] border-b border-line bg-paper pb-4 pr-6 font-mono text-[8px] font-normal uppercase tracking-[0.16em] text-ink/35">
                  Criterio
                </th>
                <th className="border-x border-t border-ink/25 bg-surface/80 px-5 pb-4 pt-4 align-bottom">
                  <span className="block font-serif text-xl font-normal">
                    Brotalia Vita
                  </span>
                  <span className="mt-1 block font-mono text-[10px] text-ink/55">
                    59,99 €
                  </span>
                </th>
                <th className="w-[24%] border-b border-line px-5 pb-4 align-bottom">
                  <span className="block text-[13px] font-medium">
                    Sensores IoT tipo Xiaomi Flower Care
                  </span>
                  <span className="mt-1 block font-mono text-[10px] text-ink/40">
                    15–20 €
                  </span>
                </th>
                <th className="w-[22%] border-b border-line pl-5 pb-4 align-bottom">
                  <span className="block text-[13px] font-medium">
                    Medidores analógicos de aguja
                  </span>
                  <span className="mt-1 block font-mono text-[10px] text-ink/40">
                    5–10 €
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.feature} className="align-top">
                  <th
                    scope="row"
                    className="sticky left-0 z-10 border-b border-line bg-paper py-4 pr-6 text-[13px] font-normal text-ink/70"
                  >
                    {row.feature}
                  </th>
                  <td className="border-x border-b border-line bg-surface/80 px-5 py-4 text-[13px] font-medium text-ink">
                    {row.vita}
                  </td>
                  <td className="border-b border-line px-5 py-4 text-[13px] text-ink/55">
                    {row.iot}
                  </td>
                  <td className="border-b border-line py-4 pl-5 text-[13px] text-ink/55">
                    {row.analog}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-5 max-w-[720px] font-mono text-[8px] uppercase leading-relaxed tracking-[0.12em] text-ink/35">
          Datos de Xiaomi Flower Care según especificaciones públicas de 2024.
          Los medidores de aguja varían por fabricante y modelo.
        </p>
      </div>
    </section>
  );
}
