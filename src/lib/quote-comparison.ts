/**
 * Tools for comparing offers entered by the property owner.
 * No quote is generated, submitted, stored, or validated by R2F.
 *
 * 2026-12-06 — ChatGPT (GPT-6), competitor-gap delivery.
 */
export type QuoteComparison = {
  enteredCount: number;
  lowestCents: number | null;
  highestCents: number | null;
  spreadCents: number | null;
  lowestPositions: number[];
};

/**
 * Positive CAD total in cents, with a maximum of two decimal places.
 * Accepts a decimal comma and ordinary nonbreaking thousands spaces.
 * Rejects Infinity, scientific notation, negative and zero amounts.
 */
export function parseQuoteTotal(value: string): number | null {
  const normalized = value.trim().replace(/[\s\u00a0\u202f]/g, "").replace(",", ".");
  if (!/^(?:0|[1-9]\d{0,7})(?:\.\d{1,2})?$/.test(normalized)) return null;

  const amount = Number(normalized);
  if (!Number.isFinite(amount) || amount <= 0) return null;

  return Math.round(amount * 100);
}

export function compareQuoteTotals(values: string[]): QuoteComparison {
  const valid = values
    .map((value, position) => ({ cents: parseQuoteTotal(value), position }))
    .filter((row): row is { cents: number; position: number } => row.cents !== null);

  if (valid.length === 0) {
    return {
      enteredCount: 0,
      lowestCents: null,
      highestCents: null,
      spreadCents: null,
      lowestPositions: [],
    };
  }

  const amounts = valid.map((row) => row.cents);
  const lowestCents = Math.min(...amounts);
  const highestCents = Math.max(...amounts);

  return {
    enteredCount: valid.length,
    lowestCents,
    highestCents,
    spreadCents: valid.length >= 2 ? highestCents - lowestCents : null,
    lowestPositions: valid.filter((row) => row.cents === lowestCents).map((row) => row.position),
  };
}

const cadFormat = new Intl.NumberFormat("fr-CA", {
  style: "currency",
  currency: "CAD",
});

export function formatQuoteCents(cents: number): string {
  return cadFormat.format(cents / 100);
}
