import type { Range } from "./types";

export function formatCurrency(cents: number): string {
  return `${(cents / 100).toFixed(2).replace(".", ",")} €`;
}

export function formatDecimal(value: number, digits = 1): string {
  return value.toFixed(digits).replace(".", ",");
}

export function formatInteger(value: number): string {
  return Math.round(value).toString();
}

export function formatRange(range: Range, unit = ""): string {
  const decimals = Number.isInteger(range.min) && Number.isInteger(range.max) ? 0 : 1;
  const body = `${range.min.toFixed(decimals).replace(".", ",")}–${range.max
    .toFixed(decimals)
    .replace(".", ",")}`;
  return unit ? `${body} ${unit}` : body;
}
