// DealDiver app: state, hash routing, toolbar wiring, rendering.
// Runs entirely offline: it reads DEALS from data.js and nothing else.

const state = { q: "", category: "all", store: "all", band: "all", signal: "all", sort: "pct" };

const $ = (id) => document.getElementById(id);

function uniqueValues(key) {
  return Array.from(new Set(DEALS.map((d) => d[key]))).sort();
}

function fillSelect(id, values, label) {
  const el = $(id);
  el.innerHTML = '<option value="all">' + label + '</option>' + values.map((v) => '<option value="' + v + '">' + v + "</option>").join("");
}

function currentList() {
  return sortDeals(filterDeals(DEALS, state), state.sort);
}

function renderHome() {
  const list = currentList();
  $("stats").innerHTML = statsHtml(statsOf(DEALS));
  $("dives").innerHTML = diveStripHtml(DEALS);
  $("result-count").textContent = list.length + " of " + DEALS.length + " deals";
  $("grid").innerHTML = gridHtml(list);
  $("detail").innerHTML = "";
  $("detail").hidden = true;
  $("home").hidden = false;
}

function renderDetail(id) {
  const deal = DEALS.find((d) => d.id === id);
  if (!deal) {
    renderHome();
    return;
  }
  $("home").hidden = true;
  $("detail").hidden = false;
  $("detail").innerHTML = detailHtml(deal, DEALS);
  window.scrollTo(0, 0);
}

function route() {
  const hash = window.location.hash || "#/";
  const match = hash.match(/^#\/deal\/([a-z0-9]+)$/);
  if (match) renderDetail(match[1]);
  else renderHome();
}

function wireToolbar() {
  $("q").addEventListener("input", (e) => { state.q = e.target.value; renderHome(); });
  $("category").addEventListener("change", (e) => { state.category = e.target.value; renderHome(); });
  $("store").addEventListener("change", (e) => { state.store = e.target.value; renderHome(); });
  $("band").addEventListener("change", (e) => { state.band = e.target.value; renderHome(); });
  $("signal").addEventListener("change", (e) => { state.signal = e.target.value; renderHome(); });
  $("sort").addEventListener("change", (e) => { state.sort = e.target.value; renderHome(); });
  $("clear").addEventListener("click", () => {
    Object.assign(state, { q: "", category: "all", store: "all", band: "all", signal: "all", sort: "pct" });
    $("q").value = "";
    $("category").value = "all";
    $("store").value = "all";
    $("band").value = "all";
    $("signal").value = "all";
    $("sort").value = "pct";
    renderHome();
  });
}

function init() {
  document.getElementById("checked-stamp").textContent = "Prices checked " + META.checkedStamp + " · " + DEALS.length + " deals";
  document.getElementById("sources").textContent = "Sources: " + META.sources.join(" · ");
  fillSelect("category", uniqueValues("category"), "All categories");
  fillSelect("store", uniqueValues("store"), "All stores");
  fillSelect("band", ["under20", "20to39", "40plus"], "Any discount");
  document.querySelectorAll("#band option").forEach((opt) => { opt.textContent = BAND_LABELS[opt.value] || opt.textContent; });
  fillSelect("signal", ["NEW LOW", "STRONG", "ROUTINE"], "Any signal");
  fillSelect("sort", [], "Sort");
  $("sort").innerHTML = Object.keys(SORTS).map((k) => '<option value="' + k + '">' + SORTS[k] + "</option>").join("");
  $("sort").value = "pct";
  wireToolbar();
  window.addEventListener("hashchange", route);
  route();
}

document.addEventListener("DOMContentLoaded", init);
