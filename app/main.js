// Deal Lantern's router: two hash routes, one live filter state.
//
//   #/            the board, with search and filters
//   #/deal/<id>   one deal, with its verdict and its evidence
//
// The board re-renders from the filter state on every keystroke and every control
// change, so what the screenshots show is the site actually working. The list
// keeps the search box focused after a re-render; the detail page scrolls to top.
// window.__shotReady is false while a page renders and true once it is on screen,
// so a screenshot script knows when to capture.

import { deals } from "./data.js";
import { dealPage, listPage, missingPage } from "./views.js";
import { discountPercent, verdictRank } from "./verdict.js";
import { visibleDeals } from "./filters.js";

const app = document.getElementById("app");

const state = { query: "", category: "All", store: "All", minDiscount: 0, sort: "verdict" };

function relatedDeals(deal) {
  return deals
    .filter((d) => d.id !== deal.id && d.category === deal.category)
    .sort(
      (a, b) =>
        verdictRank(a) - verdictRank(b) || discountPercent(b) - discountPercent(a),
    )
    .slice(0, 3);
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?#]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = found ? `${found.title} | Deal Lantern` : "Deal not found | Deal Lantern";
    app.innerHTML = found ? dealPage(found, relatedDeals(found)) : missingPage();
  } else {
    const shown = visibleDeals(deals, state);
    document.title = "Deal Lantern — Black Friday & Cyber Monday 2026";
    app.innerHTML = listPage(deals, state, shown);
    wireControls();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function rerenderList(keepFocus) {
  const shown = visibleDeals(deals, state);
  const search = app.querySelector("#q");
  const pos = search ? search.selectionStart : 0;
  app.innerHTML = listPage(deals, state, shown);
  wireControls();
  if (keepFocus) {
    const next = app.querySelector("#q");
    next.focus();
    next.setSelectionRange(pos, pos);
  }
}

function wireControls() {
  const search = app.querySelector("#q");
  if (search) search.addEventListener("input", () => {
    state.query = search.value;
    rerenderList(true);
  });
  const store = app.querySelector("#store");
  if (store) store.addEventListener("change", () => {
    state.store = store.value;
    rerenderList(false);
  });
  const mind = app.querySelector("#mind");
  if (mind) mind.addEventListener("change", () => {
    state.minDiscount = Number(mind.value);
    rerenderList(false);
  });
  const sort = app.querySelector("#sort");
  if (sort) sort.addEventListener("change", () => {
    state.sort = sort.value;
    rerenderList(false);
  });
  app.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.category = chip.dataset.category;
      rerenderList(false);
    });
  });
  const clear = app.querySelector("#clear-filters");
  if (clear) clear.addEventListener("click", () => {
    state.query = "";
    state.category = "All";
    state.store = "All";
    state.minDiscount = 0;
    rerenderList(false);
  });
}

window.addEventListener("hashchange", render);
render();
