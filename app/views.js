// HTML for every page of Deal Lantern, built from the deal data. Every value that
// comes from the data is escaped before it reaches the page, and every link to a
// store opens in a new tab with rel="noopener".

import { discountPercent, savingDollars, verdictLabel } from "./verdict.js";
import { SORTS, allCategories, allStores } from "./filters.js";

const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const usd = (n) => `$${Number(n).toLocaleString("en-US")}`;

function checkedLine(iso) {
  const when = new Date(iso).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Jakarta",
  });
  return `Checked ${when} WIB`;
}

export function statsStrip(deals) {
  const total = deals.length;
  const lowest = deals.filter((d) => d.verdict === "lowest").length;
  const avgOff =
    total === 0 ? 0 : Math.round(deals.reduce((s, d) => s + discountPercent(d), 0) / total);
  const saved = deals.reduce((s, d) => s + savingDollars(d), 0);
  return `<section class="stats" aria-label="Board summary">
  <div class="stat"><b>${total}</b><span>verified deals</span></div>
  <div class="stat"><b>${lowest}</b><span>lowest-ever prices</span></div>
  <div class="stat"><b>${avgOff}%</b><span>average discount</span></div>
  <div class="stat"><b>${usd(saved)}</b><span>total savings if you bought one of each</span></div>
</section>`;
}

export function controls(deals, state) {
  const categories = allCategories(deals);
  const stores = allStores(deals);
  const chips = ["All", ...categories]
    .map(
      (c) =>
        `<button type="button" class="chip" data-category="${escape(c)}" aria-pressed="${state.category === c}">${escape(c)}</button>`,
    )
    .join("");
  const storeOptions = ["All", ...stores]
    .map((s) => `<option${state.store === s ? " selected" : ""}>${escape(s)}</option>`)
    .join("");
  const sortOptions = Object.entries(SORTS)
    .map(([k, label]) => `<option value="${k}"${state.sort === k ? " selected" : ""}>${label}</option>`)
    .join("");
  return `<section class="controls" aria-label="Search and filters">
  <div class="row">
    <label for="q">Search</label>
    <input id="q" type="search" placeholder="Try “TV”, “AirPods”, “Dyson”…" value="${escape(state.query)}">
    <label for="store">Store</label>
    <select id="store">${storeOptions}</select>
    <label for="mind">Discount</label>
    <select id="mind">
      <option value="0"${state.minDiscount === 0 ? " selected" : ""}>Any discount</option>
      <option value="30"${state.minDiscount === 30 ? " selected" : ""}>30% off or more</option>
      <option value="50"${state.minDiscount === 50 ? " selected" : ""}>50% off or more</option>
    </select>
    <label for="sort">Sort</label>
    <select id="sort">${sortOptions}</select>
  </div>
  <div class="chips">${chips}</div>
</section>`;
}

function card(deal, rank) {
  const off = discountPercent(deal);
  const saved = savingDollars(deal);
  return `<li class="deal-card">
  <div class="card-top"><span class="rank">#${rank}</span><span class="verdict verdict-${escape(deal.verdict)}">${escape(verdictLabel(deal))}</span></div>
  <h2><a href="#/deal/${encodeURIComponent(deal.id)}">${escape(deal.title)}</a></h2>
  <p class="meta">${escape(deal.store)} · ${escape(deal.category)}</p>
  <p class="price-row"><span class="sale">${usd(deal.price)}</span><span class="was">usually <s>${usd(deal.was)}</s></span><span class="off">${off}% off</span></p>
  <p class="save">You save ${usd(saved)}</p>
  <p class="evidence">${escape(deal.evidence)}</p>
  <div class="card-foot">
    <span class="checked">${checkedLine(deal.checked)} · ${escape(deal.source)}</span>
    <a class="store-link" href="${escape(deal.url)}" target="_blank" rel="noopener">View at ${escape(deal.store)} ↗</a>
  </div>
</li>`;
}

export function listPage(deals, state, shown) {
  const head = `${statsStrip(deals)}${controls(deals, state)}`;
  const filtered = state.query || state.category !== "All" || state.store !== "All" || state.minDiscount > 0;
  const clear = filtered ? ` <button type="button" id="clear-filters" class="chip">Clear filters</button>` : "";
  const line = `<p class="result-line">Showing <b>${shown.length}</b> of <b>${deals.length}</b> deals${filtered ? " matching your filters" : ""} — sorted ${escape(SORTS[state.sort].toLowerCase())}.${clear}</p>`;
  if (shown.length === 0) {
    return `${head}${line}<div class="empty"><p><strong>No deal matches.</strong></p><p>Try a different search, or clear the store and discount filters.</p></div>`;
  }
  return `${head}${line}<ul class="deals">${shown.map((d, i) => card(d, i + 1)).join("")}</ul>`;
}

export function dealPage(deal, related) {
  const off = discountPercent(deal);
  const saved = savingDollars(deal);
  const rel =
    related.length === 0
      ? ""
      : `<section class="related"><h2>More deals like this</h2><ul>${related
          .map(
            (r) =>
              `<li><a href="#/deal/${encodeURIComponent(r.id)}">${escape(r.title)}</a><br><span class="meta">${escape(r.store)} · ${usd(r.price)} <s>${usd(r.was)}</s> · ${discountPercent(r)}% off · ${escape(verdictLabel(r))}</span></li>`,
          )
          .join("")}</ul></section>`;
  return `<p><a class="back" href="#/">&larr; All deals</a></p>
<article class="detail">
  <h1>${escape(deal.title)}</h1>
  <p class="meta">${escape(deal.store)} · ${escape(deal.category)}</p>
  <div class="verdict-box ${escape(deal.verdict)}">
    <span class="verdict verdict-${escape(deal.verdict)}">${escape(verdictLabel(deal))}</span>
    <p>${escape(deal.evidence)}</p>
  </div>
  <table class="price-table">
    <tr><th>Sale price</th><td><strong>${usd(deal.price)}</strong></td></tr>
    <tr><th>Usual price</th><td><s>${usd(deal.was)}</s></td></tr>
    <tr><th>Discount</th><td>${off}% off — you save ${usd(saved)}</td></tr>
    <tr><th>Store</th><td>${escape(deal.store)} — <a href="${escape(deal.url)}" target="_blank" rel="noopener">open the product at ${escape(deal.store)} ↗</a></td></tr>
    <tr><th>Price checked</th><td>${checkedLine(deal.checked)}</td></tr>
    <tr><th>Read in</th><td>${escape(deal.source)}</td></tr>
  </table>
  <div class="detail-actions">
    <a class="store-link" href="${escape(deal.url)}" target="_blank" rel="noopener">Buy it at ${escape(deal.store)} ↗</a>
    <span class="note">Prices change fast on Black Friday weekend — the store page is the final word.</span>
  </div>
</article>
${rel}`;
}

export function missingPage() {
  return `<h1>Deal not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
