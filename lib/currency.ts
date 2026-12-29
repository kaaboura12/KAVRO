export const PLACEHOLDER_PRICE_TND = "[XX] TND";

/**
 * Centralized TND currency formatter.
 * Never invents prices: displays "[XX] TND" when amount is null.
 */
export function formatTnd(amount: number | null | undefined): string {
  if (amount === null || amount === undefined || Number.isNaN(amount)) {
    return PLACEHOLDER_PRICE_TND;
  }

  const isWhole = Number.isInteger(amount);
  const formatted = new Intl.NumberFormat("en-TN", {
    minimumFractionDigits: isWhole ? 0 : 2,
    maximumFractionDigits: isWhole ? 0 : 3,
  }).format(amount);

  return `${formatted} TND`;
}

