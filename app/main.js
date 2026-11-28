// The deal finder: hash routes, live search and filters, no network.
//   #/            the board, with search and filters (state in the hash)
//   #/deal/<id>   one deal, with its verdict and evidence
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals } from "./data.js";
import { applyFilters, stateFromHash, stateToHash, sortDeals } from "./filters.js";
import { cardsHtml, dealPage, listPage, missingPage } from "./views.js";

const app = document.getElementById("app");

function renderBoard() {
  const state = stateFromHash(location.hash);
  const shown = applyFilters(deals, state);
  app.innerHTML = listPage(deals, state, shown);
  const grid = app.querySelector("#grid");
  const count = app.querySelector("#count");

  const readControls = () => ({
    query: app.querySelector("#q").value,
    category: app.querySelector("#cat").value,
    store: app.querySelector("#store").value,
    minOff: Number(app.querySelector("#min").value),
    verdict: app.querySelector("#verdict").value,
    sort: app.querySelector("#sort").value,
  });

  const refresh = (push) => {
    const next = readControls();
    const filtered = sortDeals(applyFilters(deals, next), next.sort);
    grid.innerHTML = cardsHtml(deals, filtered);
    const label = next.sort === "pct" ? "biggest % off" : next.sort === "saved" ? "most dollars saved" : next.sort === "price" ? "lowest price" : "name";
    count.textContent = `${filtered.length} of ${deals.length} deals · sorted by ${label}`;
    if (push) history.replaceState(null, "", stateToHash(next));
  };

  app.querySelector("#q").addEventListener("input", () => refresh(true));
  for (const id of ["cat", "store", "min", "verdict", "sort"]) {
    app.querySelector(`#${id}`).addEventListener("change", () => refresh(true));
  }
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | PriceProof Friday`;
    app.innerHTML = found ? dealPage(found) : missingPage();
  } else {
    document.title = "PriceProof Friday — Black Friday 2026 deals, checked";
    renderBoard();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
