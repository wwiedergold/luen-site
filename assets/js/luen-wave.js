/* Luen-Welle. Keine Abhängigkeiten. Auf jeder Seite mit defer laden.
   <div class="wave" data-wave="line|arc" data-p="68"></div>  */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg", uid = 0;
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  function el(n, a, p) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
  function bell(d) { return Math.exp(-d * d / 2); }
  function settle(t) { return 1 - Math.exp(-3.4 * t) * Math.cos(3.1 * t); }

  function Wave(host) {
    var arc = host.dataset.wave === "arc", W = arc ? 440 : (host.dataset.width ? +host.dataset.width : 660), H = arc ? 380 : (host.dataset.height ? +host.dataset.height : 96), room = host.clientWidth;
    if (!arc && room && room < W * .7) { H = Math.max(96, Math.round(H * .72)); W = Math.max(320, room); }   /* schmal: gleiche Strichstärke statt Verkleinerung */
    var id = "luen-glow-" + (++uid), self = this;
    this.host = host; this.room = room; this.arc = arc; this.W = W; this.H = H; this.p = +host.dataset.p || 0; this.k = 1;
    this.B = H - (host.dataset.labels === "no" ? 4 : 24);
    host.textContent = "";
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, "aria-hidden": "true", focusable: "false" }, host), g = el("radialGradient", { id: id }, el("defs", {}, svg));
    el("stop", { offset: 0, class: "glow-0" }, g); el("stop", { offset: .45, class: "glow-1" }, g); el("stop", { offset: 1, class: "glow-2" }, g);
    this.g = el("circle", { r: arc ? 112 : Math.max(60, H * .72), fill: "url(#" + id + ")", class: "wave-glow" }, svg);
    var sw = Math.min(host.dataset.stroke || (arc ? 2 : 1.7), arc ? 9 : W / 230);
    this.off = el("path", { class: "wave-off", "stroke-width": sw }, svg);
    this.on = el("path", { class: "wave-on", "stroke-width": sw }, svg);
    this.you = el("path", { class: "wave-you", "stroke-width": arc ? 3.4 : 3 }, svg);
    if (host.dataset.labels !== "no") [0, 25, 50, 75, 100].forEach(function (q) {
      var a = q * 2.7 - 135, r = a * Math.PI / 180, t = el("text", arc ? { x: 220 + 128 * Math.sin(r), y: 204 - 128 * Math.cos(r), "text-anchor": "middle" } : { x: 2 + q * (W - 4) / 100, y: H - 4, "text-anchor": q === 0 ? "start" : q === 100 ? "end" : "middle" }, svg);
      t.textContent = q;
    });
    this.draw();
  }
  Wave.prototype.draw = function () {
    var p = this.p * this.k, on = "", off = "", i, h, s, amp = Math.min(1, .3 + this.k * .7), self = this;
    if (this.arc) {
      var R = 146, P = function (a, q) { var t = (a * 2.7 - 135) * Math.PI / 180; return (220 + q * Math.sin(t)).toFixed(1) + " " + (204 - q * Math.cos(t)).toFixed(1); };
      amp *= 34;
      for (i = 0; i <= 100; i++) { h = (i <= p ? 17 : 10) + amp * bell((i - p) / 4.2); s = "M" + P(i, R) + "L" + P(i, R + h); if (i <= p) on += s; else off += s; }
      this.you.setAttribute("d", "M" + P(p, R - 4) + "L" + P(p, R + 21 + amp)); s = P(p, R + amp * .5).split(" ");
    } else {
      var B = this.B, st = (this.W - 4) / 100, base = Math.min(20, this.H * .17); amp *= B - base - 14;
      for (i = 0; i <= 100; i++) { h = (i <= p ? base : base * .65) + amp * bell((i - p) / 4.2); s = "M" + (2 + i * st).toFixed(1) + " " + B + "V" + (B - h).toFixed(1); if (i <= p) on += s; else off += s; }
      s = [(2 + p * st).toFixed(1), (B - amp * .45).toFixed(1)]; this.you.setAttribute("d", "M" + s[0] + " " + B + "V" + (B - amp - base - 6).toFixed(1));
    }
    this.on.setAttribute("d", on); this.off.setAttribute("d", off); this.g.setAttribute("cx", s[0]); this.g.setAttribute("cy", s[1]);
    if (this.out) this.out(Math.min(this.p, Math.round(p)));
  };
  Wave.prototype.set = function (p) { cancelAnimationFrame(this.raf); this.k = 1; this.p = p; this.draw(); };
  Wave.prototype.to = function (p) {           /* gleitet von der aktuellen Position */
    var a = this.p, self = this, t0; cancelAnimationFrame(this.raf); this.k = 1;
    if (calm.matches) { this.p = p; return this.draw(); }
    this.raf = requestAnimationFrame(function f(n) { t0 = t0 || n; var t = (n - t0) / 1000; self.p = t > 1.7 ? p : a + (p - a) * settle(t); self.draw(); if (t <= 1.7) self.raf = requestAnimationFrame(f); });
  };
  Wave.prototype.play = function () {
    var self = this, t0; cancelAnimationFrame(this.raf);
    if (calm.matches) { this.k = 1; return this.draw(); }
    this.k = 0; this.draw();
    this.raf = requestAnimationFrame(function f(n) { t0 = t0 || n; var t = (n - t0) / 1000; self.k = t > 1.9 ? 1 : settle(t); self.draw(); if (t <= 1.9) self.raf = requestAnimationFrame(f); });
  };
  var seen = "IntersectionObserver" in window ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { seen.unobserve(e.target); e.target.luenWave.play(); } }); }, { threshold: .35 }) : null;
  var rt; addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () {
    document.querySelectorAll("[data-wave]").forEach(function (h) { var o = h.luenWave; if (!o || o.room === h.clientWidth) return; cancelAnimationFrame(o.raf); h.dataset.p = o.p; make(h).out = o.out; });
  }, 150); });
  function make(h) { return h.luenWave = new Wave(h); }
  document.querySelectorAll("[data-wave]").forEach(function (h) { make(h); if (seen && !h.hasAttribute("data-still")) seen.observe(h); });

  /* Rechner: der Ergebnisbalken wird zur Welle. Liest nur die Breite, die das Rechner-Skript ohnehin setzt. */
  var bar = document.querySelector(".result-bar"), fill = document.getElementById("result-bar-fill") || document.querySelector(".result-bar-fill");
  if (bar && fill && "MutationObserver" in window) {
    var h = document.createElement("div"); h.className = "wave"; h.dataset.wave = "line"; h.dataset.p = "0";
    if (/resting|sleeping/.test(location.pathname)) h.style.setProperty("--wave-color", /sleeping/.test(location.pathname) ? "var(--sleep)" : "var(--rhr)");
    bar.insertBefore(h, bar.firstChild); bar.classList.add("has-wave"); make(h); var last = -1;
    new MutationObserver(function () { var v = parseFloat(fill.style.width) || 0; if (v === last) return; last = v; if (h.clientWidth && h.luenWave.room !== h.clientWidth) make(h); if (v > 0) h.luenWave.to(v); else h.luenWave.set(0); }).observe(fill, { attributes: true, attributeFilter: ["style"] });
  }
  window.LuenWave = { make: make };
})();
