/* Startseite: „Dein Platz unter 100“ und einmalige Einblendungen */
(function () {
  "use strict";
  // Older app versions open luen.app/#support. The support section now has its own page.
  if (location.hash === "#support") {
    location.replace((document.documentElement.lang === "de" ? "/de" : "") + "/support/");
    return;
  }
  // FRIEND registry, Kaminsky LA et al., Mayo Clin Proc. 2015;90(11):1515-1523. Same table as the Luen app.
  var NORMS = {
      male: {
          '20-29': [[29.0,5],[32.1,10],[40.1,25],[48.0,50],[55.2,75],[61.8,90],[66.3,95]],
          '30-39': [[27.2,5],[30.2,10],[35.9,25],[42.4,50],[49.2,75],[56.5,90],[59.8,95]],
          '40-49': [[24.2,5],[26.8,10],[31.9,25],[37.8,50],[45.0,75],[52.1,90],[55.6,95]],
          '50-59': [[20.9,5],[22.8,10],[27.1,25],[32.6,50],[39.7,75],[45.6,90],[50.7,95]],
          '60-69': [[17.4,5],[19.8,10],[23.7,25],[28.2,50],[34.5,75],[40.3,90],[43.0,95]],
          '70+': [[16.3,5],[17.1,10],[20.4,25],[24.4,50],[30.4,75],[36.6,90],[39.7,95]]
      },
      female: {
          '20-29': [[21.7,5],[23.9,10],[30.5,25],[37.6,50],[44.7,75],[51.3,90],[56.0,95]],
          '30-39': [[19.0,5],[20.9,10],[25.3,25],[30.2,50],[36.1,75],[41.4,90],[45.8,95]],
          '40-49': [[17.0,5],[18.8,10],[22.1,25],[26.7,50],[32.4,75],[38.4,90],[41.7,95]],
          '50-59': [[16.0,5],[17.3,10],[19.9,25],[23.4,50],[27.6,75],[32.0,90],[35.9,95]],
          '60-69': [[13.4,5],[14.6,10],[17.2,25],[20.0,50],[23.8,75],[27.0,90],[29.4,95]],
          '70+': [[13.1,5],[13.6,10],[15.6,25],[18.3,50],[20.8,75],[23.1,90],[24.1,95]]
      }
  };
  var root = document.querySelector("[data-place]"); 
  if (root) {
    var de = document.documentElement.lang.slice(0, 2) === "de", wave = root.querySelector("[data-wave]"), range = root.querySelector("input"), say = root.querySelector(".place-say"), sel = root.querySelector("select"), sex = "male", used = false;
    var valueFor = function (p, t) { for (var i = 1; i < t.length; i++) if (p <= t[i][1]) return t[i - 1][0] + (t[i][0] - t[i - 1][0]) * (p - t[i - 1][1]) / (t[i][1] - t[i - 1][1]); return t[t.length - 1][0]; };
    var ages = function (a) { return a === "70+" ? (de ? "ab 70" : "aged 70 and over") : (de ? "zwischen " + a.replace("-", " und ") : "aged " + a.replace("-", " to ")); };
    var write = function () {
      var p = +range.value, v = valueFor(p, NORMS[sex][sel.value]).toFixed(1), who = de ? (sex === "male" ? "Männern" : "Frauen") : (sex === "male" ? "men" : "women");
      if (de) v = v.replace(".", ",");
      say.innerHTML = de ? "Mit einer VO2 Max von <b>" + v + "</b> liegst du vor etwa <b>" + p + " von 100</b> " + who + " " + ages(sel.value) + "." : "A VO2 max of <b>" + v + "</b> puts you ahead of about <b>" + p + " in 100</b> " + who + " " + ages(sel.value) + ".";
      range.setAttribute("aria-valuetext", say.textContent);
    };
    range.addEventListener("input", function () { wave.luenWave.set(+range.value); write(); });
    range.addEventListener("change", function () { if (!used && window.luenTrack) window.luenTrack("home_place_used", { lang: document.documentElement.lang }); used = true; });
    sel.addEventListener("change", write);
    root.querySelectorAll(".seg button").forEach(function (b) { b.addEventListener("click", function () { root.querySelectorAll(".seg button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); }); sex = b.value; write(); }); });
    write();
  }
  var num = document.querySelector("[data-dial-num]"), dial = document.querySelector("[data-wave=arc]");
  if (num && dial) dial.luenWave.out = function (v) { num.textContent = v; };
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); e.target.classList.add("is-drawn"); } }); }, { threshold: .3 });
  document.querySelectorAll("[data-draw]").forEach(function (e) { e.classList.add("will-draw"); io.observe(e); });
})();
