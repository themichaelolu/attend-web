export interface Receipt {
  subtotal: number;
  fee: number;
  total: number;
}

const CARD_FEE_PERCENT = 0.029;
const CARD_FEE_FLAT = 0.3;

/** Standard card-processing fee model: 2.9% + $0.30 per ticket, passed to the buyer. */
export function computeReceipt(unitPrice: number, quantity: number): Receipt {
  const subtotal = round2(unitPrice * quantity);
  const fee = round2(subtotal * CARD_FEE_PERCENT + CARD_FEE_FLAT * quantity);
  return { subtotal, fee, total: round2(subtotal + fee) };
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}
