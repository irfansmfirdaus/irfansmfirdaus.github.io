// Fun Thing page: filter chips, card -> detail panel, date stepper for monitors.
(function () {
  "use strict";
  var script = document.currentScript;
  var base = (script && script.dataset.base) || "";

  function init() {
    var root = document.querySelector(".ft");
    if (!root) return;
    var cards = Array.prototype.slice.call(root.querySelectorAll(".ft-card"));
    var panels = Array.prototype.slice.call(root.querySelectorAll(".ft-panel"));
    var chips = Array.prototype.slice.call(root.querySelectorAll(".ft-chip"));
    var detail = root.querySelector("#ft-detail");

    // Dates in file names: YYYY-MM-DD or DD-MM-YYYY.
    function parseDate(s) {
      var m = /(\d{4})-(\d{2})-(\d{2})/.exec(s);
      if (m) return new Date(+m[1], +m[2] - 1, +m[3]);
      m = /(\d{2})-(\d{2})-(\d{4})/.exec(s);
      if (m) return new Date(+m[3], +m[2] - 1, +m[1]);
      return null;
    }
    function fmt(t) {
      return new Date(t).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
    }

    function select(id) {
      cards.forEach(function (c) { c.setAttribute("aria-pressed", String(c.dataset.id === id)); });
      panels.forEach(function (p) { p.hidden = p.dataset.id !== id; });
    }

    function setFilter(key) {
      chips.forEach(function (ch) { ch.setAttribute("aria-pressed", String(ch.dataset.filter === key)); });
      cards.forEach(function (c) { c.hidden = !(key === "all" || c.dataset.kind === key); });
      var current = cards.filter(function (c) { return !c.hidden && c.getAttribute("aria-pressed") === "true"; });
      if (!current.length) {
        var first = cards.filter(function (c) { return !c.hidden; })[0];
        if (first) select(first.dataset.id);
      }
    }

    cards.forEach(function (c) {
      c.addEventListener("click", function () { select(c.dataset.id); });
    });
    chips.forEach(function (ch) {
      ch.addEventListener("click", function () { setFilter(ch.dataset.filter); });
    });

    // Live strip: freshness dot + jump to its panel.
    Array.prototype.forEach.call(root.querySelectorAll(".ft-live-item"), function (b) {
      var dot = b.querySelector(".ft-dot");
      var d = parseDate(b.dataset.date || "");
      if (d) {
        var age = Math.floor((Date.now() - d.getTime()) / 864e5);
        dot.classList.add(age <= 14 ? "is-fresh" : "is-old");
        b.title = "Data age: " + age + " days";
      } else {
        dot.classList.add("is-old");
      }
      b.addEventListener("click", function () {
        setFilter("all");
        select(b.dataset.target);
        if (detail) detail.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    });

    // Monitor panels: build a shared date axis from the image file names.
    panels.forEach(function (p) {
      var figs = Array.prototype.slice.call(p.querySelectorAll(".ft-fig[data-files]"));
      if (!figs.length) return;
      var series = figs.map(function (f) {
        var byDate = {};
        (f.dataset.files || "").split("|").forEach(function (path) {
          if (!path) return;
          var d = parseDate(path.split("/").pop());
          if (d) byDate[d.getTime()] = path;
        });
        return byDate;
      });
      var seen = {};
      var dates = [];
      series.forEach(function (s) {
        Object.keys(s).forEach(function (t) { if (!seen[t]) { seen[t] = 1; dates.push(+t); } });
      });
      dates.sort(function (a, b) { return b - a; }); // newest first

      var label = p.querySelector(".ft-date");
      var prev = p.querySelector(".ft-prev");
      var next = p.querySelector(".ft-next");
      var i = 0;

      function show() {
        var t = dates[i];
        figs.forEach(function (f, k) {
          var src = t !== undefined ? series[k][t] : null;
          f.hidden = !src;
          if (src) f.querySelector("img").src = base + src;
        });
        label.textContent = t !== undefined ? fmt(t) + " (" + (i + 1) + "/" + dates.length + ")" : "No images found";
        prev.disabled = i >= dates.length - 1; // older
        next.disabled = i <= 0; // newer
      }
      prev.addEventListener("click", function () { if (i < dates.length - 1) { i++; show(); } });
      next.addEventListener("click", function () { if (i > 0) { i--; show(); } });
      show();
    });

    if (cards.length) select(cards[0].dataset.id);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
