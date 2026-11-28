// DealDiver views: HTML strings for deal cards and the detail page.
// Everything is escaped through esc() so a deal name can never break the
// page. No network calls here — the site renders from its own data only.

function esc(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function signalClass(signal) {
  if (signal === "NEW LOW") return "sig-newlow";
  if (signal === "STRONG") return "sig-strong";
  return "sig-routine";
}

function depthBar(deal) {
  const pct = discountOf(deal);
  return '<div class="depth" title="Discount depth: ' + pct + '% off"><span class="depth-fill" style="width:' + pct + '%"></span><span class="depth-label">' + pct + '% deep</span></div>';
}

function cardHtml(deal) {
  const pct = discountOf(deal);
  const saved = savedOf(deal);
  return (
    '<article class="card" id="deal-' + deal.id + '">' +
    '<div class="card-top"><span class="chip store">' + esc(deal.store) + '</span>' +
    '<span class="chip cat">' + esc(deal.category) + '</span>' +
    '<span class="signal ' + signalClass(deal.signal) + '">' + esc(deal.signal) + '</span></div>' +
    '<h3 class="card-name"><a href="#/deal/' + deal.id + '">' + esc(deal.name) + '</a></h3>' +
    '<div class="price-row"><span class="sale">' + money(deal.sale) + '</span>' +
    '<span class="usual">' + money(deal.usual) + '</span>' +
    '<span class="save-badge">Save ' + money(saved) + ' · ' + pct + '% off</span></div>' +
    depthBar(deal) +
    '<p class="blurb">' + esc(deal.blurb) + '</p>' +
    '<div class="card-meta"><span>Checked ' + esc(deal.checked) + '</span><span>' + esc(deal.source) + '</span></div>' +
    '<div class="card-actions"><a class="btn-store" href="' + esc(deal.url) + '" target="_blank" rel="noopener">View at ' + esc(deal.store) + ' →</a>' +
    '<a class="btn-detail" href="#/deal/' + deal.id + '">Details &amp; verdict</a></div>' +
    '</article>'
  );
}

function gridHtml(deals) {
  if (!deals.length) {
    return '<div class="empty"><h2>No deals match those filters</h2><p>Loosen a filter or clear the search — all 70 deals are still here.</p></div>';
  }
  return deals.map(cardHtml).join("\n");
}

function detailHtml(deal, allDeals) {
  const pct = discountOf(deal);
  const saved = savedOf(deal);
  const similar = similarDeals(allDeals, deal, 3);
  const verdict =
    deal.signal === "NEW LOW"
      ? "Verdict: buy it now. This is the lowest price the source has ever tracked — waiting risks a sell-out, not a better price."
      : deal.signal === "STRONG"
        ? "Verdict: a genuine deal. The cut is deep enough to beat the usual sale price by a wide margin — worth buying this weekend."
        : "Verdict: a fair sale, not a steal. Buy it if you need it now; the discount alone is not a reason to rush.";
  return (
    '<div class="detail"><a class="back" href="#/">← Back to all deals</a>' +
    '<div class="detail-head"><span class="chip store">' + esc(deal.store) + '</span>' +
    '<span class="chip cat">' + esc(deal.category) + '</span>' +
    '<span class="signal ' + signalClass(deal.signal) + '">' + esc(deal.signal) + '</span></div>' +
    '<h2>' + esc(deal.name) + '</h2>' +
    '<div class="detail-prices"><div><span class="lbl">Sale price</span><span class="big">' + money(deal.sale) + '</span></div>' +
    '<div><span class="lbl">Usual price</span><span class="big struck">' + money(deal.usual) + '</span></div>' +
    '<div><span class="lbl">You save</span><span class="big save">' + money(saved) + ' (' + pct + '%)</span></div></div>' +
    depthBar(deal) +
    '<div class="verdict"><strong>' + verdict + '</strong><p>' + esc(deal.blurb) + '</p></div>' +
    '<div class="detail-meta"><p>Checked: <strong>' + esc(deal.checked) + '</strong></p>' +
    '<p>Price source: <strong>' + esc(deal.source) + '</strong></p>' +
    '<p><a class="btn-store" href="' + esc(deal.url) + '" target="_blank" rel="noopener">View this deal at ' + esc(deal.store) + ' →</a></p></div>' +
    '<h3>Similar dives</h3><div class="grid similar">' + similar.map(cardHtml).join("\n") + '</div></div>'
  );
}

function statsHtml(stats) {
  return (
    '<div class="stat"><span class="stat-num">' + stats.count + '</span><span class="stat-lbl">deals checked</span></div>' +
    '<div class="stat"><span class="stat-num">' + stats.avgPct + '%</span><span class="stat-lbl">average discount</span></div>' +
    '<div class="stat"><span class="stat-num">' + money(stats.totalSaved) + '</span><span class="stat-lbl">total savings</span></div>' +
    '<div class="stat"><span class="stat-num">' + stats.newLow + '</span><span class="stat-lbl">all-time lows</span></div>'
  );
}

function diveStripHtml(deals) {
  const top = deepestDives(deals, 5);
  return top
    .map((d, i) => '<a class="dive" href="#/deal/' + d.id + '"><span class="dive-rank">#' + (i + 1) + '</span><span class="dive-name">' + esc(d.name) + '</span><span class="dive-pct">' + discountOf(d) + '% off · ' + money(d.sale) + '</span></a>')
    .join("\n");
}
