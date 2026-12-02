"use strict";
(function () {
  const area = document.querySelector(".click-area");
  if (!area) return;
  area.addEventListener("click", function () {
    if (typeof window.callClick === "function") window.callClick();
  }, { passive: true });
})();
