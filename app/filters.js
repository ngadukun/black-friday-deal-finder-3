// DealDiver filters: pure functions over the deal list. No DOM here, so the
// same rules can be unit-checked without a browser.

function discountOf(deal) {
  if (!deal.usual || deal.usual <= 0) return 0;
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

function savedOf(deal) {
  return Math.round((deal.usual - deal.sale) * 100) / 100;
}

function bandOf(deal) {
  const pct = discountOf(deal);
  if (pct >= 40) return "40plus";
  if (pct >= 20) return "20to39";
  return "under20";
}

const BAND_LABELS = {
  all: "Any discount",
  "40plus": "40% off or more",
  "20to39": "20–39% off",
  under20: "Under 20% off",
};

const SORTS = {
  pct: "Biggest % off",
  saved: "Biggest $ saved",
  price: "Lowest sale price",
  usual: "Highest usual price",
  name: "Name A–Z",
};

function filterDeals(deals, state) {
  const q = (state.q || "").trim().toLowerCase();
  return deals.filter((deal) => {
    if (q && !deal.name.toLowerCase().includes(q) && !deal.store.toLowerCase().includes(q)) return false;
    if (state.category && state.category !== "all" && deal.category !== state.category) return false;
    if (state.store && state.store !== "all" && deal.store !== state.store) return false;
    if (state.signal && state.signal !== "all" && deal.signal !== state.signal) return false;
    if (state.band && state.band !== "all" && bandOf(deal) !== state.band) return false;
    return true;
  });
}

function sortDeals(deals, sortKey) {
  const list = deals.slice();
  if (sortKey === "pct") list.sort((a, b) => discountOf(b) - discountOf(a) || savedOf(b) - savedOf(a));
  else if (sortKey === "saved") list.sort((a, b) => savedOf(b) - savedOf(a) || discountOf(b) - discountOf(a));
  else if (sortKey === "price") list.sort((a, b) => a.sale - b.sale);
  else if (sortKey === "usual") list.sort((a, b) => b.usual - a.usual);
  else if (sortKey === "name") list.sort((a, b) => a.name.localeCompare(b.name));
  return list;
}

function statsOf(deals) {
  if (!deals.length) return { count: 0, avgPct: 0, totalSaved: 0, newLow: 0 };
  const totalPct = deals.reduce((sum, d) => sum + discountOf(d), 0);
  const totalSaved = deals.reduce((sum, d) => sum + savedOf(d), 0);
  return {
    count: deals.length,
    avgPct: Math.round(totalPct / deals.length),
    totalSaved: Math.round(totalSaved * 100) / 100,
    newLow: deals.filter((d) => d.signal === "NEW LOW").length,
  };
}

function deepestDives(deals, n) {
  return sortDeals(deals, "pct").slice(0, n);
}

function similarDeals(deals, deal, n) {
  const sameCat = deals.filter((d) => d.id !== deal.id && d.category === deal.category);
  const byCloseness = sameCat.sort((a, b) => Math.abs(discountOf(a) - discountOf(deal)) - Math.abs(discountOf(b) - discountOf(deal)));
  const picked = byCloseness.slice(0, n);
  if (picked.length < n) {
    const rest = deals.filter((d) => d.id !== deal.id && !picked.includes(d));
    picked.push(...sortDeals(rest, "pct").slice(0, n - picked.length));
  }
  return picked;
}

function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
