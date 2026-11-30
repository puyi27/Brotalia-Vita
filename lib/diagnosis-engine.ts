import { speciesById, substrateById } from "./botanical-data";
import { formatDecimal, formatRange } from "./format";
import type {
  Diagnosis,
  DiagnosisKind,
  DiagnosisStep,
  MetricState,
  PresetId,
  Range,
  SensorKey,
  SensorReading,
  SpeciesId,
  SpeciesProfile,
  SubstrateId,
  SubstrateProfile,
} from "./types";

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

const roundTo = (value: number, step: number) => Math.round(value / step) * step;

export function getTargets(
  speciesId: SpeciesId,
  substrateId: SubstrateId,
): Record<SensorKey, Range> {
  const species = speciesById[speciesId];
  const substrate = substrateById[substrateId];

  const retentionFactor = 1 + (1 / substrate.retention - 1) * 0.6;
  const moistureMin = clamp(
    Math.round(species.ideal.moisture.min * retentionFactor),
    5,
    78,
  );
  const moistureMax = clamp(
    Math.round(species.ideal.moisture.max * retentionFactor),
    moistureMin + 4,
    84,
  );

  const ecMin = Math.max(80, species.ideal.ec.min + substrate.ecShift);
  const ecMax = Math.max(ecMin + 120, species.ideal.ec.max + substrate.ecShift);

  return {
    moisture: { min: moistureMin, max: moistureMax },
    ph: { ...species.ideal.ph },
    ec: { min: ecMin, max: ecMax },
    temperature: { ...species.ideal.temperature },
  };
}

function rangeState(value: number, range: Range, tolerance: number): MetricState {
  if (value < range.min - tolerance) return "low";
  if (value > range.max + tolerance) return "high";
  return "ideal";
}

function calculateWater(
  species: SpeciesProfile,
  substrate: SubstrateProfile,
  reading: SensorReading,
  targetMin: number,
): number {
  const deficit = Math.max(3, targetMin - reading.moisture);
  const liters = species.potVolumeMl / 1000;
  const raw = (liters * deficit * 5.5) / substrate.retention;
  return clamp(Math.round(raw / 10) * 10, 60, 750);
}

const oledActions: Record<DiagnosisKind, string> = {
  optimal: "ÓPTIMO",
  dry: "REGAR HOY",
  "critical-dry": "REGAR HOY",
  wet: "NO REGAR",
  saturated: "REVISAR DRENAJE",
  "ph-low": "SUBIR pH",
  "ph-high": "BAJAR pH",
  "nutrients-low": "ABONAR SUAVE",
  "nutrients-high": "LAVAR SUSTRATO",
  hot: "MOVER A SOMBRA",
  cold: "ALEJAR DEL FRÍO",
};

const badges: Record<DiagnosisKind, string> = {
  optimal: "En rango",
  dry: "Riego pendiente",
  "critical-dry": "Riego urgente",
  wet: "Suelo mojado",
  saturated: "Riesgo de pudrición",
  "ph-low": "pH bajo",
  "ph-high": "pH alto",
  "nutrients-low": "Nutrientes bajos",
  "nutrients-high": "Sales altas",
  hot: "Calor en el sustrato",
  cold: "Frío en el sustrato",
};

interface Advice {
  title: string;
  summary: string;
  steps: DiagnosisStep[];
}

function buildAdvice(
  kind: DiagnosisKind,
  species: SpeciesProfile,
  substrate: SubstrateProfile,
  reading: SensorReading,
  targets: Record<SensorKey, Range>,
  waterMl: number | null,
): Advice {
  const moisture = Math.round(reading.moisture);
  const ph = formatDecimal(reading.ph);
  const ec = Math.round(reading.ec);
  const temp = formatDecimal(reading.temperature);
  const water = waterMl ?? 0;
  const plant = species.shortName.toLowerCase();

  switch (kind) {
    case "dry":
    case "critical-dry": {
      const critical = kind === "critical-dry";
      return {
        title: critical
          ? "Demasiados días sin agua"
          : `La mezcla está seca para una ${plant}`,
        summary: critical
          ? `${moisture} % está muy por debajo del mínimo (${targets.moisture.min} %) para tu ${plant}. Las hojas pueden curvarse y el sustrato ya no tiene reserva útil.`
          : `${moisture} % de humedad: por debajo del ${targets.moisture.min} % que necesita una ${plant} en ${substrate.phrase}. Toca regar hoy, sin encharcar.`,
        steps: [
          {
            title: `Riega unos ${water} ml, en ${critical ? "tres" : "dos"} tandas`,
            detail: `Reparte el agua por la superficie y espera 20 segundos entre tandas para que ${substrate.absorption}.`,
          },
          {
            title: "Deja drenar y vacía el plato",
            detail: "Las raíces necesitan aire. Un plato con agua durante 24 horas es la vía rápida a la pudrición.",
          },
          {
            title: critical ? "No abones en este riego" : "Vuelve a medir mañana",
            detail: critical
              ? "Un sustrato seco concentra las sales y quema la raíz. Abona en el siguiente riego, nunca en este."
              : `Si a las 24 horas sigues por debajo del ${targets.moisture.min} %, añade la mitad de lo que has regado.`,
          },
        ],
      };
    }

    case "wet":
      return {
        title: "La maceta va demasiado cargada de agua",
        summary: `${moisture} % de humedad en ${substrate.phrase}, por encima del ${targets.moisture.max} % que tolera tu ${plant}. Entre riego y riego, la raíz necesita aire.`,
        steps: [
          {
            title: `No riegues hasta bajar del ${targets.moisture.max} %`,
            detail: `Comprueba la sonda cada día. Con ${substrate.phrase}, el descenso es ${substrate.drainage.toLowerCase()}.`,
          },
          {
            title: "Saca el agua del plato y eleva la maceta",
            detail: "Una rejilla o dos tapones bajo el tiesto mejoran la aireación sin cambiar la planta de sitio.",
          },
          {
            title: "Vigila las hojas amarillas",
            detail: species.warning,
          },
        ],
      };

    case "saturated":
      return {
        title: "El sustrato está saturado",
        summary: `${moisture} % de humedad: el agua ya no drena y el oxígeno se agota. En una ${plant}, la pudrición de raíz puede empezar en dos o tres días.`,
        steps: [
          {
            title: "Inclina la maceta y deja escurrir",
            detail: "Retira el plato durante 24 horas y coloca la maceta en un sitio aireado, sin sol directo.",
          },
          {
            title: "Revisa las raíces si sigue igual mañana",
            detail: "Raíces marrones y blandas significan pudrición. Córtalas con tijera limpia y trasplanta a mezcla nueva.",
          },
          {
            title: `Pasa a ${substrateById[species.preferredSubstrate].phrase}`,
            detail: "Mejor drenaje y una maceta con los agujeros libres. El sustrato se arregla antes de volver a regar.",
          },
        ],
      };

    case "ph-low":
      return {
        title: `pH ${ph}: demasiado ácido`,
        summary: `Está por debajo del rango ${formatRange(targets.ph)}. A este pH, tu ${plant} absorbe peor el calcio y el magnesio aunque haya nutrientes en el sustrato.`,
        steps: [
          {
            title: "Añade un corrector alcalino suave",
            detail: "Una cucharadita rasa de cal agrícola por litro de mezcla, removida solo en la capa superior.",
          },
          {
            title: "Riega con agua reposada",
            detail: "Deja el agua 24 horas en un recipiente abierto para que pierda cloro y se atempere.",
          },
          {
            title: "Espera una semana para volver a medir",
            detail: substrate.phNote,
          },
        ],
      };

    case "ph-high":
      return {
        title: `pH ${ph}: el sustrato se ha vuelto alcalino`,
        summary: `Por encima del máximo (${formatRange(targets.ph)}). El agua dura y el exceso de abono suben el pH y bloquean el hierro; las hojas nuevas salen amarillas entre los nervios.`,
        steps: [
          {
            title: "Cambia a agua filtrada o de lluvia",
            detail: "Evita el agua directa del grifo si tu zona es dura. Deja reposar la que uses para regar.",
          },
          {
            title: "Añade materia orgánica ácida",
            detail: "Una capa fina de turba o fibra de coco ayuda a bajar el pH sin forzarlo de golpe.",
          },
          {
            title: "No abones hasta corregir",
            detail: "Las sales altas y el pH alto se refuerzan entre sí. Primero el agua, después el abono.",
          },
        ],
      };

    case "nutrients-low":
      return {
        title: "Hay poca comida disponible",
        summary: `${ec} µS/cm por debajo del mínimo (${Math.round(targets.ec.min)}) para una ${plant} en ${substrate.phrase}. No es urgente, pero el crecimiento se frena y las hojas nuevas salen pequeñas.`,
        steps: [
          {
            title: "Abona a media dosis",
            detail: species.feeding,
          },
          {
            title: "Nunca abones en seco",
            detail: "Hazlo después de un riego normal, con el sustrato ya húmedo y el plato vacío.",
          },
          {
            title: "Vuelve a medir en dos riegos",
            detail: "La conductividad tarda en estabilizarse. No repitas abono a ciegas.",
          },
        ],
      };

    case "nutrients-high":
      return {
        title: "Sales acumuladas en el sustrato",
        summary: `${ec} µS/cm supera el límite cómodo (${Math.round(targets.ec.max)}) para esta mezcla. El exceso de abono quema las puntas de las raíces y seca los bordes de las hojas.`,
        steps: [
          {
            title: "Lava el sustrato",
            detail: "Deja pasar agua templada equivalente a dos o tres veces el volumen de la maceta, siempre con drenaje libre.",
          },
          {
            title: "No abones durante tres riegos",
            detail: "La planta todavía tiene reservas. Espera a que la conductividad baje antes de volver al abono.",
          },
          {
            title: "Vacía el plato después de lavar",
            detail: "El agua de lavado lleva las sales que quieres fuera, no dentro de la maceta.",
          },
        ],
      };

    case "hot":
      return {
        title: "La raíz se está calentando",
        summary: `${temp} °C en el sustrato, por encima del máximo cómodo (${targets.temperature.max} °C). La planta pierde agua más rápido de lo que la raíz puede absorber.`,
        steps: [
          {
            title: "Saca la maceta del sol directo",
            detail: "Muévela a una zona con luz indirecta y corriente suave. El sustrato tarda horas en enfriarse.",
          },
          {
            title: "Riega al amanecer",
            detail: "El agua de la mañana tiene tiempo de penetrar antes de que apriete el calor.",
          },
          {
            title: "No pulverices a pleno sol",
            detail: "Las gotas hacen de lupa y marcan las hojas. Si pulverizas, hazlo al atardecer.",
          },
        ],
      };

    case "cold":
      return {
        title: "El sustrato está demasiado frío",
        summary: `${temp} °C, por debajo del mínimo (${targets.temperature.min} °C). Las raíces dejan de absorber y el agua se queda parada en la maceta.`,
        steps: [
          {
            title: "Aléjala de la ventana y del suelo frío",
            detail: "Un cristal por la noche puede bajar varios grados. Separa la maceta 30 cm de la ventana.",
          },
          {
            title: "No riegues hasta que suba de 16 °C",
            detail: "Agua fría sobre raíz fría es la peor combinación. Espera a que el sustrato se atempere.",
          },
          {
            title: "Revisa el plato",
            detail: "Sin consumo de agua, cualquier resto se convierte en encharcamiento.",
          },
        ],
      };

    default:
      return {
        title: "Todo en rango. No riegues por rutina.",
        summary: `Tu ${plant} está dentro de lo que pide: ${moisture} % de humedad en ${substrate.phrase}, pH ${ph} y ${ec} µS/cm. La siguiente lectura manda más que el calendario.`,
        steps: [
          {
            title: "No riegues hoy",
            detail: `Queda margen hasta el mínimo (${targets.moisture.min} %). Espera a que la sonda vuelva a marcar ese valor.`,
          },
          {
            title: "Gira la maceta un cuarto de vuelta",
            detail: "Cambia la cara que mira a la ventana para que el tallo no se venza hacia la luz.",
          },
          {
            title: "Revisa el plato",
            detail: "Si hay agua acumulada, retírala. El exceso es más frecuente que la sequía.",
          },
        ],
      };
  }
}

export function diagnose(
  speciesId: SpeciesId,
  substrateId: SubstrateId,
  reading: SensorReading,
): Diagnosis {
  const species = speciesById[speciesId];
  const substrate = substrateById[substrateId];
  const targets = getTargets(speciesId, substrateId);

  const moistureState = rangeState(reading.moisture, targets.moisture, 1.5);
  const phState = rangeState(reading.ph, targets.ph, 0.1);
  const tempState = rangeState(reading.temperature, targets.temperature, 0.5);
  const ecState: MetricState =
    reading.ec < targets.ec.min * 0.75
      ? "low"
      : reading.ec > targets.ec.max * 1.2
        ? "high"
        : "ideal";

  let kind: DiagnosisKind = "optimal";

  if (reading.moisture < targets.moisture.min - 8) {
    kind = "critical-dry";
  } else if (reading.moisture > targets.moisture.max + 9) {
    kind = "saturated";
  } else if (reading.temperature > targets.temperature.max + 4) {
    kind = "hot";
  } else if (reading.temperature < targets.temperature.min - 4) {
    kind = "cold";
  } else if (reading.moisture < targets.moisture.min - 1.5) {
    kind = "dry";
  } else if (reading.moisture > targets.moisture.max + 1.5) {
    kind = "wet";
  } else if (phState === "low") {
    kind = "ph-low";
  } else if (phState === "high") {
    kind = "ph-high";
  } else if (ecState === "low") {
    kind = "nutrients-low";
  } else if (ecState === "high") {
    kind = "nutrients-high";
  } else if (tempState === "high") {
    kind = "hot";
  } else if (tempState === "low") {
    kind = "cold";
  }

  const waterMl =
    kind === "dry" || kind === "critical-dry"
      ? calculateWater(species, substrate, reading, targets.moisture.min)
      : null;

  const advice = buildAdvice(kind, species, substrate, reading, targets, waterMl);

  const notes: string[] = [];
  const addNote = (note: string) => {
    if (notes.length < 3 && !notes.includes(note)) notes.push(note);
  };

  if (
    moistureState === "low" &&
    kind !== "dry" &&
    kind !== "critical-dry"
  ) {
    addNote(
      `La humedad también está baja (${Math.round(reading.moisture)} %). Riega antes de tocar el pH o el abono.`,
    );
  }

  if (
    moistureState === "high" &&
    kind !== "wet" &&
    kind !== "saturated"
  ) {
    addNote(
      `La humedad sigue alta (${Math.round(reading.moisture)} %). No añadas más agua al corregir el resto.`,
    );
  }

  if (phState !== "ideal" && kind !== "ph-low" && kind !== "ph-high") {
    addNote(
      `El pH está ${phState === "low" ? "bajo" : "alto"} (${formatDecimal(reading.ph)}) frente al rango ${formatRange(targets.ph)}. Corrígelo en una semana, no en el riego de hoy.`,
    );
  }

  if (ecState !== "ideal" && kind !== "nutrients-low" && kind !== "nutrients-high") {
    addNote(
      `La conductividad está ${ecState === "low" ? "baja" : "alta"} (${Math.round(reading.ec)} µS/cm). ${
        ecState === "low"
          ? "Abona en el siguiente riego."
          : "Evita abonar hasta lavar el sustrato."
      }`,
    );
  }

  if (tempState !== "ideal" && kind !== "hot" && kind !== "cold") {
    addNote(
      `La temperatura del sustrato (${formatDecimal(reading.temperature)} °C) está fuera del rango ${formatRange(targets.temperature, "°C")}. Revisa la ubicación.`,
    );
  }

  const action =
    kind === "dry" || kind === "critical-dry"
      ? `REGAR ${waterMl} ML`
      : oledActions[kind];

  const alertKinds: DiagnosisKind[] = [
    "critical-dry",
    "saturated",
    "hot",
    "cold",
  ];

  return {
    kind,
    tone:
      kind === "optimal"
        ? "good"
        : alertKinds.includes(kind)
          ? "alert"
          : "watch",
    badge: badges[kind],
    title: advice.title,
    summary: advice.summary,
    steps: advice.steps,
    notes,
    waterMl,
    oled: {
      species: species.oledName,
      humidity: Math.round(reading.moisture),
      action,
      micro: `pH ${formatDecimal(reading.ph)} · ${Math.round(reading.ec)} µS · ${formatDecimal(
        reading.temperature,
      )}°`,
    },
    metrics: [
      {
        key: "moisture",
        label: "Humedad",
        value: `${Math.round(reading.moisture)}`,
        unit: "%",
        ideal: formatRange(targets.moisture, "%"),
        state: moistureState,
      },
      {
        key: "ph",
        label: "pH",
        value: formatDecimal(reading.ph),
        unit: "",
        ideal: formatRange(targets.ph),
        state: phState,
      },
      {
        key: "ec",
        label: "Nutrientes",
        value: `${Math.round(reading.ec)}`,
        unit: "µS/cm",
        ideal: formatRange(targets.ec, "µS/cm"),
        state: ecState,
      },
      {
        key: "temperature",
        label: "Temperatura",
        value: formatDecimal(reading.temperature),
        unit: "°C",
        ideal: formatRange(targets.temperature, "°C"),
        state: tempState,
      },
    ],
    targets,
  };
}

export function buildPreset(
  speciesId: SpeciesId,
  substrateId: SubstrateId,
  preset: PresetId,
): SensorReading {
  const targets = getTargets(speciesId, substrateId);
  const moistureMid = roundTo(
    (targets.moisture.min + targets.moisture.max) / 2,
    1,
  );
  const phMid = roundTo((targets.ph.min + targets.ph.max) / 2, 0.1);
  const ecMid = roundTo((targets.ec.min + targets.ec.max) / 2, 10);
  const tempMid = roundTo(
    (targets.temperature.min + targets.temperature.max) / 2,
    0.5,
  );

  if (preset === "hot-dry") {
    return {
      moisture: clamp(
        targets.moisture.min - 15,
        4,
        targets.moisture.min - 4,
      ),
      ph: clamp(roundTo(targets.ph.min + 0.2, 0.1), 4, 8.5),
      ec: clamp(roundTo(targets.ec.min * 0.85, 10), 0, 1500),
      temperature: clamp(
        roundTo(targets.temperature.max + 4, 0.5),
        5,
        40,
      ),
    };
  }

  if (preset === "overwatered") {
    return {
      moisture: clamp(targets.moisture.max + 14, 20, 92),
      ph: phMid,
      ec: clamp(roundTo(targets.ec.max + 180, 10), 0, 1500),
      temperature: clamp(
        roundTo(targets.temperature.min + 2, 0.5),
        5,
        40,
      ),
    };
  }

  return {
    moisture: moistureMid,
    ph: phMid,
    ec: ecMid,
    temperature: tempMid,
  };
}

function seedFrom(text: string): number {
  let seed = 7;
  for (let index = 0; index < text.length; index += 1) {
    seed = (seed * 31 + text.charCodeAt(index)) % 2147483647;
  }
  return seed;
}

function mulberry32(seed: number) {
  let value = seed;
  return () => {
    value |= 0;
    value = (value + 0x6d2b79f5) | 0;
    let next = Math.imul(value ^ (value >>> 15), 1 | value);
    next = (next + Math.imul(next ^ (next >>> 7), 61 | next)) ^ next;
    return ((next ^ (next >>> 14)) >>> 0) / 4294967296;
  };
}

export function buildHistory(
  speciesId: SpeciesId,
  substrateId: SubstrateId,
  reading: SensorReading,
  days = 30,
): number[] {
  const targets = getTargets(speciesId, substrateId);
  const random = mulberry32(seedFrom(`${speciesId}-${substrateId}`));
  const values: number[] = [];
  let value = targets.moisture.max - 4;

  for (let index = 0; index < days; index += 1) {
    if (index > 0) {
      value -= 1 + random() * 2.2;
      if (value < targets.moisture.min - 4) {
        value = targets.moisture.max - random() * 6;
      }
      value += (random() - 0.5) * 2;
      value = clamp(value, 4, 92);
    }
    values.push(Math.round(value));
  }

  values[days - 1] = Math.round(reading.moisture);
  return values;
}
