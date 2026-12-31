(function () {
  "use strict";

  const clickArea = document.querySelector(".click-area");
  clickArea.addEventListener("click", function (event) {
    if ("button" in event && event.button !== 0) return;
    if (typeof window.callClick === "function") window.callClick();
  });

})();
