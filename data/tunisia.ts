/**
 * All 24 Governorates of Tunisia.
 */
export const TUNISIAN_GOVERNORATES = [
  "Tunis",
  "Ariana",
  "Ben Arous",
  "Manouba",
  "Nabeul",
  "Zaghouan",
  "Bizerte",
  "Beja",
  "Jendouba",
  "Kef",
  "Siliana",
  "Sousse",
  "Monastir",
  "Mahdia",
  "Sfax",
  "Kairouan",
  "Kasserine",
  "Sidi Bouzid",
  "Gabes",
  "Medenine",
  "Tataouine",
  "Gafsa",
  "Tozeur",
  "Kebili",
] as const;

export type TunisianGovernorate = (typeof TUNISIAN_GOVERNORATES)[number];

/**
 * Validates common Tunisian phone formats:
 * - 8 digits (e.g., 20123456 or 20 123 456)
 * - With +216 or 00216 prefix (e.g., +216 20 123 456)
 */
export function isValidTunisianPhone(raw: string): boolean {
  const cleaned = raw.replace(/[\s\-().]/g, "");
  return /^(?:\+216|00216)?[24579]\d{7}$/.test(cleaned);
}

