/* Darbak — Stir-style motion layer. Design only: reveals sections as they
   scroll into view, title first. Changes no text and no behaviour of the
   existing js/i18n.js + js/main.js (load this file after them).
   Everything stays readable with JS off or reduced motion on. */
/* «الدرب» snake strip: presentation only. Splits the existing .cities
   line into stations on a winding gold route — same words, nothing added
   or removed. Re-renders when the EN toggle flips html lang. */
(function () {
  "use strict";
  var EN = {"جدة":"Jeddah","مكة":"Makkah","المدينة":"Madinah","الطائف":"Taif",
    "الرياض":"Riyadh","الدمام":"Dammam","أبها":"Abha","ينبع":"Yanbu",
    "المطارات":"Airports","جميع أنحاء المملكة":"All Saudi Arabia"};
  function render() {
    document.querySelectorAll(".cities").forEach(function (el) {
      if (!el.dataset.cities) {
        el.dataset.cities = el.textContent.split("•").map(function (t) {
          return t.trim(); }).filter(Boolean).join("|");
      }
      var en = document.documentElement.lang === "en";
      var names = el.dataset.cities.split("|");
      el.classList.add("snake");
      el.setAttribute("aria-label", names.join("، "));
      el.innerHTML = '<span class="turn" aria-hidden="true"></span>' +
        names.map(function (n, i) {
          return '<span class="st" data-i="' + i + '"><i aria-hidden="true"></i><b>' +
            (en && EN[n] ? EN[n] : n) + "</b></span>";
        }).join("");
    });
  }
  render();
  new MutationObserver(render).observe(document.documentElement,
    { attributes: true, attributeFilter: ["lang"] });
})();

(function () {
  "use strict";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!("IntersectionObserver" in window)) return;

  var targets = document.querySelectorAll(
    ".sec-head, .route, .car, .why, .svc, .stat, .card, .faq details, .faq .qa"
  );
  if (!targets.length) return;

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry, i) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      el.style.transitionDelay = Math.min(i, 5) * 0.08 + "s";
      el.classList.add("in");
      io.unobserve(el);
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

  targets.forEach(function (el) {
    var rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) return; // already visible: never hide it
    el.classList.add("reveal");
    io.observe(el);
  });
})();

/* Golden route progress: a dashed «الدرب» line fills as you scroll.
   Decoration only (aria-hidden), no text, no behaviour change. */
(function () {
  "use strict";
  var bar = document.createElement("div");
  bar.id = "darb-route-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);
  var ticking = false;
  function update() {
    var max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (max > 0 ? Math.min(100, (scrollY / max) * 100) : 0) + "%";
    ticking = false;
  }
  addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
})();
