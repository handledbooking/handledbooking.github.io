/* =====================================================================================
   Motion for every shop page: smooth scrolling (Lenis) and animation (GSAP + ScrollTrigger),
   with plain-JavaScript versions of the React Bits effects used on the Handled website
   (SplitText, ScrollReveal, ScrollVelocity, SpotlightCard, Magnet, ShinyText).

   Optional by design. If lib/ fails to load, or the visitor's phone asks for less motion,
   window.Motion stays null and the page works exactly as it did without this file.
   index.html calls Motion.step(n) and Motion.scrollTo(el) from go(); nothing else depends on it.
   ===================================================================================== */
(function () {
  var root = document.documentElement;
  function reveal() { root.classList.remove("motion-pre") }
  var g = window.gsap, ST = window.ScrollTrigger;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !g || !ST) { window.Motion = null; reveal(); return }
  g.registerPlugin(ST);
  root.classList.add("motion");
  var fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  var M = window.Motion = {};
  function $(s) { return document.querySelector(s) }
  function $$(s) { return [].slice.call(document.querySelectorAll(s)) }

  /* ---------- Smooth scrolling. Phones keep their own native scrolling (Lenis only smooths the wheel). ---------- */
  var lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on("scroll", ST.update);
    g.ticker.add(function (t) { lenis.raf(t * 1000) });
    g.ticker.lagSmoothing(0);
  }
  M.lenis = lenis;
  M.scrollTo = function (el) {
    if (lenis) lenis.scrollTo(el, { duration: 1.1 });
    else el.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  /* The page must not scroll behind the slideshow. */
  var lb = $("#lightbox");
  if (lb && lenis) new MutationObserver(function () { lb.hidden ? lenis.start() : lenis.stop() }).observe(lb, { attributes: true, attributeFilter: ["hidden"] });

  /* ---------- SplitText: wrap each word so it can rise out of its own line. Keeps tags like the colored <span>. ---------- */
  function split(el) {
    var words = [];
    (function walk(n) {
      [].slice.call(n.childNodes).forEach(function (c) {
        if (c.nodeType === 1) { if (!c.classList.contains("mw")) walk(c); return }
        if (c.nodeType !== 3 || !c.textContent.trim()) return;
        var f = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(function (p) {
          if (!p) return;
          if (/^\s+$/.test(p)) { f.appendChild(document.createTextNode(p)); return }
          var w = document.createElement("span"), i = document.createElement("span");
          w.className = "mw"; i.className = "mwi"; i.textContent = p;
          w.appendChild(i); f.appendChild(w); words.push(i);
        });
        n.replaceChild(f, c);
      });
    })(el);
    return words;
  }

  /* ---------- Hero entrance ---------- */
  var heroWords = $("#headline") ? split($("#headline")) : [];
  var tl = g.timeline({ defaults: { ease: "power3.out" } });
  tl.from("#hero-bg", { scale: 1.14, duration: 2.4, ease: "power2.out" }, 0)
    .from("#eyebrow", { y: 14, opacity: 0, duration: 0.6 }, 0.1)
    .from(heroWords, { yPercent: 115, duration: 0.85, stagger: 0.07 }, 0.18)
    .from("#intro", { y: 16, opacity: 0, duration: 0.7 }, 0.5)
    .from("#cta .btn, #trust .pill, #stats>*, #soc a", { y: 12, opacity: 0, duration: 0.5, stagger: 0.06 }, 0.65)
    .from("#app", { y: 46, opacity: 0, duration: 0.9 }, 0.45);
  reveal();

  /* Hero photo drifts slower than the page as you scroll past it. */
  g.to("#hero-bg", { yPercent: 14, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  /* ---------- ScrollVelocity: the slogan band runs faster while you scroll, and turns around when you scroll up. ---------- */
  var band = $("#band");
  if (band) {
    band.style.animation = "none";
    var half = 0, x = 0, dir = 1, lastY = scrollY, vel = 0;
    var measure = function () { half = band.scrollWidth / 2 };
    measure(); addEventListener("resize", measure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    g.ticker.add(function (t, dt) {
      if (!half) return;
      var y = scrollY, d = y - lastY; lastY = y;
      vel += (d - vel) * 0.12;
      if (vel > 0.4) dir = 1; else if (vel < -0.4) dir = -1;
      var speed = 45 + Math.min(700, Math.abs(vel) * 22);
      x -= dir * speed * Math.min(dt, 50) / 1000;
      x = ((x % half) - half) % half;
      band.style.transform = "translate3d(" + x.toFixed(2) + "px,0,0)";
    });
  }

  /* ---------- ScrollReveal: section headings rise in word by word as they come on screen. ---------- */
  $$("section h2").forEach(function (h) {
    if (h.closest("#app")) return;
    var w = split(h);
    g.from(w, { yPercent: 110, opacity: 0, duration: 0.8, stagger: 0.06, ease: "power3.out", scrollTrigger: { trigger: h, start: "top 88%", once: true } });
  });

  /* Cards: How it works, shop locations, gallery. */
  var cards = ".steps3>div, .loc, #gal button, .film, .rev";
  g.set(cards, { y: 34, opacity: 0 });
  ST.batch(cards, {
    start: "top 92%", once: true,
    onEnter: function (b) { g.to(b, { y: 0, opacity: 1, duration: 0.75, stagger: 0.09, ease: "power3.out", clearProps: "transform,opacity" }) }
  });
  /* The "01 02 03" numbers count up when How it works comes on screen. */
  $$(".steps3 b").forEach(function (b) {
    var n = parseInt(b.textContent, 10), o = { v: 0 };
    if (!n) return;
    g.to(o, { v: n, duration: 0.9, ease: "power2.out", scrollTrigger: { trigger: b, start: "top 92%", once: true },
      onUpdate: function () { b.textContent = String(Math.round(o.v)).padStart(2, "0") } });
  });

  /* ---------- SpotlightCard: a soft glow follows the mouse over tiles and cards (mouse only). ---------- */
  if (fine) document.addEventListener("pointermove", function (e) {
    var c = e.target.closest && e.target.closest(".svc, .steps3>div, .loc");
    if (!c) return;
    var r = c.getBoundingClientRect();
    c.style.setProperty("--mx", (e.clientX - r.left) + "px");
    c.style.setProperty("--my", (e.clientY - r.top) + "px");
  }, { passive: true });

  /* ---------- Magnet: the call button leans toward the mouse. ---------- */
  var call = $("#call");
  if (fine && call) {
    var mx = g.quickTo(call, "x", { duration: 0.35, ease: "power3.out" }), my = g.quickTo(call, "y", { duration: 0.35, ease: "power3.out" });
    addEventListener("pointermove", function (e) {
      var r = call.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, dx = e.clientX - cx, dy = e.clientY - cy;
      if (Math.abs(dx) < r.width / 2 + 50 && Math.abs(dy) < r.height / 2 + 50) { mx(dx * 0.22); my(dy * 0.22) } else { mx(0); my(0) }
    }, { passive: true });
  }

  /* ---------- The quote card: each step slides in; the build total counts up. ---------- */
  function countUp(el) {
    var text = el.textContent, nums = text.match(/[\d,]+/g);
    if (!nums) return;
    var targets = nums.map(function (s) { return +s.replace(/,/g, "") }), o = { p: 0 };
    g.to(o, { p: 1, duration: 0.9, ease: "power2.out", onUpdate: function () {
      var i = 0;
      el.textContent = text.replace(/[\d,]+/g, function () { return Math.round(targets[i++] * o.p).toLocaleString("en-US") });
    }, onComplete: function () { el.textContent = text } });
  }
  var refreshT;
  M.step = function (n) {
    var app = $("#app");
    if (!app) return;
    var kids = [].slice.call(app.children).filter(function (k) { return !k.classList.contains("prog") && !k.classList.contains("stepname") });
    g.fromTo(kids, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.03, ease: "power2.out", clearProps: "transform,opacity", overwrite: true });
    if (n === 1) g.fromTo("#app .svc", { y: 18, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: 0.5, stagger: 0.035, ease: "power3.out", clearProps: "transform,opacity", delay: 0.08 });
    var price = $("#app .total .price");
    if (price) countUp(price);
    /* The card changed height, so everything below it moved: re-measure the scroll effects. */
    clearTimeout(refreshT); refreshT = setTimeout(function () { ST.refresh() }, 450);
  };

  /* The tiles on the first screen join the hero entrance. */
  tl.from("#app .svc", { y: 22, opacity: 0, scale: 0.96, duration: 0.55, stagger: 0.04 }, 0.75);
  addEventListener("load", function () { ST.refresh() });
})();
