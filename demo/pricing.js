/* =====================================================================================
   PRICE MATH: turns a service + the customer's answers into a price. No page code here,
   so it can be tested on its own (tests/pricing.test.html).

   price = (service price + every chosen option's "add") x every chosen option's "mult"
           x vehicle size (only when the service is sizeScaled)
   Modes: "instant" shows a range (low = exact, high = x rangeTop, rounded to $5),
          "from" shows a starting price, "inspect" shows no price (quoted at the shop).
   A service marked flat: true shows one exact price instead of a range.
   A chosen option can switch the item to "from" or "inspect" with its own `mode`.
   ===================================================================================== */
(function () {
  var RANK = { instant: 0, from: 1, inspect: 2 };
  function B() { return globalThis.BUSINESS || {} }
  function r5(x) { return Math.round(x / 5) * 5 }

  /* The options the customer picked for each question. An unanswered single-choice question uses its first option. */
  function chosen(service, answers) {
    var picked = [];
    answers = answers || {};
    (service.questions || []).forEach(function (q) {
      var a = answers[q.id], ids = q.multi ? (Array.isArray(a) ? a : []) : [a != null ? a : (q.options[0] && q.options[0].id)];
      q.options.forEach(function (o) { if (ids.indexOf(o.id) >= 0) picked.push({ q: q, o: o }) });
    });
    return picked;
  }

  function sizeOf(service, body) {
    if (!service.sizeScaled) return 1;
    var ov = service.sizeOverride || {}, m = B().sizeMultipliers || {};
    return typeof ov[body] == "number" ? ov[body] : typeof m[body] == "number" ? m[body] : 1;
  }

  function quoteItem(service, answers, body) {
    var picked = chosen(service, answers), base = service.price || 0, mult = 1, mode = service.mode || "instant", lines = [];
    if (base) lines.push({ label: service.name, amount: base });
    picked.forEach(function (p) {
      if (p.o.add) { base += p.o.add; lines.push({ label: p.o.label, amount: p.o.add }) }
      if (p.o.mult) mult *= p.o.mult;
      if (p.o.mode && RANK[p.o.mode] > RANK[mode]) mode = p.o.mode;
    });
    var size = sizeOf(service, body), sum = base * mult * size;
    if (size != 1 && base) lines.push({ label: body + " size", amount: Math.round(base * mult * (size - 1)) });
    if (mode == "inspect") return { mode: mode, lo: 0, hi: 0, from: 0, lines: [] };
    if (mode == "from") return { mode: mode, lo: 0, hi: 0, from: Math.round(sum), lines: lines };
    // flat: the shop charges one set price (like their tint flyer), so show that, not a range.
    var lo = Math.round(sum);
    return { mode: mode, lo: lo, hi: service.flat ? lo : r5(sum * (service.rangeTop || B().rangeTop || 1.2)), from: 0, lines: lines };
  }

  /* items: [{service, answers}] */
  function quoteBuild(items, body) {
    var t = { lo: 0, hi: 0, open: false, inspect: 0 };
    (items || []).forEach(function (it) {
      var q = quoteItem(it.service, it.answers, body);
      if (q.mode == "inspect") t.inspect++;
      else if (q.mode == "from") { t.lo += q.from; t.hi += q.from; t.open = true }
      else { t.lo += q.lo; t.hi += q.hi }
    });
    return t;
  }

  /* Short name for one item: the first chosen option with a `short` label, else the service's own. */
  function itemShort(service, answers) {
    var p = chosen(service, answers).filter(function (x) { return x.o.short })[0];
    return p ? p.o.short : (service.short || service.name);
  }
  function buildSummary(items) { return (items || []).map(function (it) { return itemShort(it.service, it.answers) }).join(" + ") }

  /* The customer's choices in words, e.g. ["Ceramic", "Windshield strip"]. */
  function answerLabels(service, answers) { return chosen(service, answers).map(function (p) { return p.o.label }) }

  function money(n) { return "$" + Math.round(n).toLocaleString("en-US") }
  /* How one item's price reads: "$129 – $155", "From $2,000" or "Free inspection". */
  function priceText(q) { return q.mode == "inspect" ? (B().inspectText || "Free inspection") : q.mode == "from" ? "From " + money(q.from) : q.lo == q.hi ? money(q.lo) : money(q.lo) + " – " + money(q.hi) }

  globalThis.Pricing = { quoteItem: quoteItem, quoteBuild: quoteBuild, buildSummary: buildSummary, itemShort: itemShort, answerLabels: answerLabels, priceText: priceText, money: money, r5: r5 };
})();
