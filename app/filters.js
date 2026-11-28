// Filtering, sorting and verdict math for the deal board. Pure functions:
// no DOM here, so the board's behaviour is easy to test and to read.

export const VERDICTS = ["new-low", "strong", "routine"];

export const VERDICT_LABEL = {
  "new-low": "New low",
  strong: "Strong deal",
  routine: "Routine cut",
};

export function percentOff(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function dollarsOff(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

export function money(n) {
  return `$${n.toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
}

export function checkedLabel(iso) {
  return new Date(iso).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
  }) + " UTC";
}

// state: { query, category, store, minOff, verdict, sort }
export function emptyState() {
  return { query: "", category: "All", store: "All", minOff: 0, verdict: "All", sort: "pct" };
}

export function applyFilters(deals, state) {
  const q = state.query.trim().toLowerCase();
  return deals.filter((d) => {
    if (q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    if (state.category !== "All" && d.category !== state.category) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (state.verdict !== "All" && d.verdict !== state.verdict) return false;
    if (percentOff(d) < state.minOff) return false;
    return true;
  });
}

export function sortDeals(shown, sort) {
  const list = [...shown];
  switch (sort) {
    case "pct":
      return list.sort((a, b) => percentOff(b) - percentOff(a) || dollarsOff(b) - dollarsOff(a));
    case "saved":
      return list.sort((a, b) => dollarsOff(b) - dollarsOff(a));
    case "price":
      return list.sort((a, b) => a.price - b.price);
    case "az":
      return list.sort((a, b) => a.title.localeCompare(b.title));
    default:
      return list;
  }
}

export function boardStats(deals) {
  const totalSaved = deals.reduce((sum, d) => sum + (d.was - d.price), 0);
  const avgOff = deals.length ? Math.round(deals.reduce((sum, d) => sum + percentOff(d), 0) / deals.length) : 0;
  const newLows = deals.filter((d) => d.verdict === "new-low").length;
  const stores = new Set(deals.map((d) => d.store)).size;
  return { count: deals.length, totalSaved, avgOff, newLows, stores };
}

// Read the board's state from the hash, so a link can open a filtered view
// (and a screenshot can show one): #/?q=tv&store=Best+Buy&min=40
export function stateFromHash(hash) {
  const state = emptyState();
  const query = hash.replace(/^#\/\?/, "");
  if (!query) return state;
  for (const pair of query.split("&")) {
    const [key, value] = pair.split("=");
    if (!value) continue;
    const v = decodeURIComponent(value.replace(/\+/g, " "));
    if (key === "q") state.query = v;
    if (key === "cat") state.category = v;
    if (key === "store") state.store = v;
    if (key === "min") state.minOff = Number(v) || 0;
    if (key === "verdict") state.verdict = v;
    if (key === "sort") state.sort = v;
  }
  return state;
}

export function stateToHash(state) {
  const parts = [];
  if (state.query) parts.push(`q=${encodeURIComponent(state.query)}`);
  if (state.category !== "All") parts.push(`cat=${encodeURIComponent(state.category)}`);
  if (state.store !== "All") parts.push(`store=${encodeURIComponent(state.store)}`);
  if (state.minOff) parts.push(`min=${state.minOff}`);
  if (state.verdict !== "All") parts.push(`verdict=${state.verdict}`);
  if (state.sort !== "pct") parts.push(`sort=${state.sort}`);
  return parts.length ? `#/?${parts.join("&")}` : "#/";
}
