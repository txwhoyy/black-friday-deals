// Filtering and sorting for the deal board. Every control on the list page runs
// through here, so the list, the count line and the detail page's "more like this"
// all agree on what a filter means.

import { discountPercent, savingDollars, verdictRank } from "./verdict.js";

export const SORTS = {
  verdict: "Best verdict first",
  percent: "Biggest % off",
  saving: "Biggest $ saving",
  price: "Lowest price",
};

export function allCategories(deals) {
  return [...new Set(deals.map((d) => d.category))].sort();
}

export function allStores(deals) {
  return [...new Set(deals.map((d) => d.store))].sort();
}

export function applyFilters(deals, state) {
  const q = state.query.trim().toLowerCase();
  return deals.filter((d) => {
    if (state.category !== "All" && d.category !== state.category) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (discountPercent(d) < state.minDiscount) return false;
    if (q !== "" && `${d.title} ${d.store} ${d.category}`.toLowerCase().indexOf(q) === -1) return false;
    return true;
  });
}

export function sortDeals(deals, sort) {
  const rows = [...deals];
  if (sort === "percent") return rows.sort((a, b) => discountPercent(b) - discountPercent(a));
  if (sort === "saving") return rows.sort((a, b) => savingDollars(b) - savingDollars(a));
  if (sort === "price") return rows.sort((a, b) => a.price - b.price);
  // Default: best verdict first, then biggest discount, then biggest saving.
  return rows.sort(
    (a, b) =>
      verdictRank(a) - verdictRank(b) ||
      discountPercent(b) - discountPercent(a) ||
      savingDollars(b) - savingDollars(a),
  );
}

export function visibleDeals(deals, state) {
  return sortDeals(applyFilters(deals, state), state.sort);
}
