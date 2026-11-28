// HTML for every page of the deal finder, built from the deal data.
// Every value is escaped before it goes into the page.

import { CHECKED_LABEL, deals } from "./data.js";
import { VERDICT_LABEL, boardStats, checkedLabel, dollarsOff, money, percentOff, sortDeals } from "./filters.js";

const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const CATEGORIES = [...new Set(deals.map((d) => d.category))].sort();
const STORES = [...new Set(deals.map((d) => d.store))].sort();

function verdictBadge(d) {
  return `<span class="badge badge-${d.verdict}">${VERDICT_LABEL[d.verdict]} · ${percentOff(d)}% off</span>`;
}

function dealCard(d) {
  return `<article class="card">
  <div class="card-top">
    ${verdictBadge(d)}
    <span class="store">${escape(d.store)}</span>
  </div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="cat">${escape(d.category)}</p>
  <p class="price"><strong>${money(d.price)}</strong> <s>${money(d.was)}</s> <span class="save">save ${money(dollarsOff(d))}</span></p>
  <p class="note">${escape(d.verdictNote)}</p>
  <p class="meta">Checked ${checkedLabel(d.checked)} · <a href="${escape(d.url)}" rel="noopener" target="_blank">View at ${escape(d.store)} ↗</a></p>
</article>`;
}

function option(value, current, label) {
  return `<option value="${escape(value)}"${value === current ? " selected" : ""}>${escape(label ?? value)}</option>`;
}

export function cardsHtml(deals, sortedShown) {
  return sortedShown.map(dealCard).join("\n") || `<p class="empty">No deal matches those filters. <a href="#/">Clear the filters</a> to see all ${deals.length} deals.</p>`;
}

export function listPage(deals, state, shown) {
  const stats = boardStats(deals);
  const cards = cardsHtml(deals, sortDeals(shown, state.sort));
  return `<section class="hero">
  <p class="kicker">Black Friday 2026 · checked ${escape(CHECKED_LABEL)}</p>
  <h1>Real deals, checked deal by deal.</h1>
  <p class="lede">Every price below was read at the store (or in a deals source naming the store) on the morning of 28 November 2026. No inflated “was” prices, no guesswork — each deal carries an honest verdict on whether it is really a deal.</p>
  <ul class="stats">
    <li><strong>${stats.count}</strong> deals checked</li>
    <li><strong>${stats.newLows}</strong> new lows</li>
    <li><strong>${stats.stores}</strong> stores</li>
    <li><strong>${stats.avgOff}%</strong> average cut</li>
    <li><strong>${money(Math.round(stats.totalSaved))}</strong> total savings</li>
  </ul>
</section>

<section class="controls" aria-label="Search and filter deals">
  <label class="search">Search
    <input type="search" id="q" value="${escape(state.query)}" placeholder="Try “AirPods”, “TV” or “Dyson”" autocomplete="off">
  </label>
  <label>Category
    <select id="cat">${option("All", state.category, "All categories")}${CATEGORIES.map((c) => option(c, state.category)).join("")}</select>
  </label>
  <label>Store
    <select id="store">${option("All", state.store, "All stores")}${STORES.map((s) => option(s, state.store)).join("")}</select>
  </label>
  <label>Discount
    <select id="min">${option(0, state.minOff, "Any discount")}${[20, 30, 40, 50].map((n) => option(n, state.minOff, `${n}% off or more`)).join("")}</select>
  </label>
  <label>Verdict
    <select id="verdict">${option("All", state.verdict, "Any verdict")}${["new-low", "strong", "routine"].map((v) => option(v, state.verdict, VERDICT_LABEL[v])).join("")}</select>
  </label>
  <label>Sort by
    <select id="sort">${option("pct", state.sort, "Biggest % off")}${option("saved", state.sort, "Most dollars saved")}${option("price", state.sort, "Lowest price")}${option("az", state.sort, "Name A–Z")}</select>
  </label>
</section>

<p class="count" id="count">${shown.length} of ${deals.length} deals · sorted by ${state.sort === "pct" ? "biggest % off" : state.sort === "saved" ? "most dollars saved" : state.sort === "price" ? "lowest price" : "name"}</p>
<div class="grid" id="grid">${cards}</div>

<section class="how">
  <h2>How a deal earns its verdict</h2>
  <ul class="verdict-key">
    <li><span class="badge badge-new-low">New low</span> At least 50% off, or a price deal trackers call the lowest they have seen this season.</li>
    <li><span class="badge badge-strong">Strong deal</span> 30–49% off a real list price — a cut worth acting on.</li>
    <li><span class="badge badge-routine">Routine cut</span> Under 30% off, or a small cut on a brand-new product. Fine if you wanted it anyway; not a reason to rush.</li>
  </ul>
  <p>“Was” is the store's own list price as shown with the sale. Sale prices were read on 28 Nov 2026, 08:00 WIB; stores can change them or sell out, so check the store link before you buy. Prices in US dollars.</p>
</section>`;
}

export function dealPage(d) {
  const same = deals.filter((x) => x.category === d.category && x.id !== d.id).slice(0, 3);
  return `<p class="back"><a href="#/">&larr; All ${deals.length} deals</a></p>
<article class="detail">
  <div class="card-top">${verdictBadge(d)}<span class="store">${escape(d.store)}</span></div>
  <h1>${escape(d.title)}</h1>
  <p class="cat">${escape(d.category)} · at ${escape(d.store)}</p>
  <p class="big-price"><strong>${money(d.price)}</strong> <s>${money(d.was)}</s></p>
  <p class="big-save">${percentOff(d)}% off — you save ${money(dollarsOff(d))}</p>
  <dl class="facts">
    <dt>Verdict</dt><dd><strong>${VERDICT_LABEL[d.verdict]}</strong> — ${escape(d.verdictNote)}</dd>
    <dt>Checked</dt><dd>${checkedLabel(d.checked)} (28 Nov 2026, 08:00 WIB)</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
    <dt>Sale ends</dt><dd>${escape(d.ends)}</dd>
  </dl>
  <p><a class="cta" href="${escape(d.url)}" rel="noopener" target="_blank">See it at ${escape(d.store)} ↗</a></p>
  <p class="fine">Prices can change or sell out — the store page is the final word. This finder earns nothing from the link.</p>
</article>
${same.length ? `<section class="more"><h2>More ${escape(d.category)} deals</h2><div class="grid">${same.map(dealCard).join("\n")}</div></section>` : ""}`;
}

export function missingPage() {
  return `<h1>Not found</h1><p>There is no deal at this address. <a href="#/">See all ${deals.length} deals</a>.</p>`;
}
