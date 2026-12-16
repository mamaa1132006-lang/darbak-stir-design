/* Darbak — Stir-style motion layer. Design only: reveals sections as they
   scroll into view, title first. Changes no text and no behaviour of the
   existing js/i18n.js + js/main.js (load this file after them).
   Everything stays readable with JS off or reduced motion on. */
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
