export type ProductId = "vita" | "pack3" | "pack5";

export interface Product {
  id: ProductId;
  name: string;
  tagline: string;
  priceCents: number;
  units: number;
  includes: string[];
}

export const PILOT_TOTAL = 50;

export const PILOT_RESERVED = 35;

export const products: Product[] = [
  {
    id: "vita",
    name: "Brotalia Vita",
    tagline: "Una sonda, una maceta, una planta que deja de adivinar.",
    priceCents: 5999,
    units: 1,
    includes: [
      "Dispositivo Brotalia Vita",
      "Funda estanca de repuesto",
      "Guía rápida con QR al simulador",
      "3 meses de app Premium",
    ],
  },
  {
    id: "pack3",
    name: "Pack 3 unidades",
    tagline: "Para el salón, la cocina y ese rincón con poca luz.",
    priceCents: 17997,
    units: 3,
    includes: [
      "3 dispositivos Brotalia Vita",
      "3 fundas estancas protectoras",
      "3 meses de Premium por unidad",
      "Envío conjunto en una sola caja",
    ],
  },
  {
    id: "pack5",
    name: "Pack 5 unidades",
    tagline: "Para coleccionistas, terrazas y casas con muchas hojas.",
    priceCents: 29995,
    units: 5,
    includes: [
      "5 dispositivos Brotalia Vita",
      "5 fundas estancas protectoras",
      "3 meses de Premium por unidad",
      "Acceso anticipado al módulo de autorriego",
    ],
  },
];

export const productById = Object.fromEntries(
  products.map((product) => [product.id, product]),
) as Record<ProductId, Product>;
