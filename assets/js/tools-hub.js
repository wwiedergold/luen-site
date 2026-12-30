/* Rechner-Übersicht: Zahl im Zifferblatt zählt mit der Welle mit. */
(function () {
  "use strict";
  var num = document.querySelector("[data-tool-num]"), dial = document.querySelector(".tool-dial [data-wave]");
  if (num && dial && dial.luenWave) dial.luenWave.out = function (v) { num.textContent = v; };
})();
