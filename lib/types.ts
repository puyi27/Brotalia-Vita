export type SpeciesId =
  | "monstera"
  | "pothos"
  | "ficus"
  | "calathea"
  | "sansevieria";

export type SubstrateId = "universal" | "aroides" | "turba" | "mineral";

export type SensorKey = "moisture" | "ph" | "ec" | "temperature";

export interface Range {
  min: number;
  max: number;
}

export interface SensorReading {
  moisture: number;
  ph: number;
  ec: number;
  temperature: number;
}

export type Difficulty = "Baja" | "Media" | "Alta";

export interface SpeciesProfile {
  id: SpeciesId;
  name: string;
  shortName: string;
  oledName: string;
  scientificName: string;
  origin: string;
  difficulty: Difficulty;
  light: string;
  potVolumeMl: number;
  potDiameterCm: number;
  ideal: Record<SensorKey, Range>;
  habit: string;
  substrateNote: string;
  warning: string;
  feeding: string;
  preferredSubstrate: SubstrateId;
}

export type Drainage = "Rápido" | "Medio" | "Lento";

export interface SubstrateProfile {
  id: SubstrateId;
  name: string;
  phrase: string;
  description: string;
  retention: number;
  ecShift: number;
  drainage: Drainage;
  absorption: string;
  phNote: string;
}

export type PresetId = "optimal" | "hot-dry" | "overwatered";

export type MetricState = "low" | "ideal" | "high";

export type DiagnosisKind =
  | "optimal"
  | "dry"
  | "critical-dry"
  | "wet"
  | "saturated"
  | "ph-low"
  | "ph-high"
  | "nutrients-low"
  | "nutrients-high"
  | "hot"
  | "cold";

export type DiagnosisTone = "good" | "watch" | "alert";

export interface DiagnosisStep {
  title: string;
  detail: string;
}

export interface DiagnosisMetric {
  key: SensorKey;
  label: string;
  value: string;
  unit: string;
  ideal: string;
  state: MetricState;
}

export interface OledOutput {
  species: string;
  humidity: number;
  action: string;
  micro: string;
}

export interface Diagnosis {
  kind: DiagnosisKind;
  tone: DiagnosisTone;
  badge: string;
  title: string;
  summary: string;
  steps: DiagnosisStep[];
  metrics: DiagnosisMetric[];
  notes: string[];
  waterMl: number | null;
  oled: OledOutput;
  targets: Record<SensorKey, Range>;
}
