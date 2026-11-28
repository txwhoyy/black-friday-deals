// Verdicts: the honest signal on each deal. A verdict is earned from evidence, never
// from the size of the discount alone.
//
//   lowest  — a price-history source recorded no lower price for this product.
//   strong  — a deep cut on a real usual price, but not a record low.
//   routine — an ordinary sale price for this product; the discount is real but common.
//
// Rank order decides the default sort: the best-verdict deals come first.

export const VERDICT_RANK = { lowest: 0, strong: 1, routine: 2 };

export const VERDICT_LABEL = {
  lowest: "Lowest ever",
  strong: "Strong deal",
  routine: "Routine sale",
};

export function verdictRank(deal) {
  return VERDICT_RANK[deal.verdict] ?? 2;
}

export function verdictLabel(deal) {
  return VERDICT_LABEL[deal.verdict] ?? "Routine sale";
}

export function discountPercent(deal) {
  if (!deal.was || deal.was <= deal.price) return 0;
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function savingDollars(deal) {
  return Math.max(0, deal.was - deal.price);
}
