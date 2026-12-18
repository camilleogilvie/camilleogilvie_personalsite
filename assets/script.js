(function () {
  "use strict";

  var WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  function pad(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function updateClock() {
    var timeEl = document.getElementById("clock-time");
    var dateEl = document.getElementById("clock-date");
    if (!timeEl || !dateEl) return;
    var now = new Date();
    timeEl.textContent = pad(now.getHours()) + ":" + pad(now.getMinutes()) + ":" + pad(now.getSeconds());
    dateEl.textContent = WEEKDAYS[now.getDay()] + " " + MONTHS[now.getMonth()] + " " + now.getDate() + ", " + now.getFullYear();
  }

  updateClock();
  setInterval(updateClock, 1000);

  var navLinks = document.querySelectorAll(".project-nav-item");

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.forEach(function (l) {
        l.classList.remove("active");
      });
      link.classList.add("active");
    });
  });

  document.querySelectorAll(".project-media").forEach(function (media) {
    var hero = media.querySelector(".project-image");
    if (!hero || hero.tagName !== "IMG") return;

    media.querySelectorAll(".thumbs img").forEach(function (thumb) {
      thumb.addEventListener("click", function () {
        var heroSrc = hero.src;
        var heroAlt = hero.alt;
        hero.src = thumb.src;
        hero.alt = thumb.alt;
        thumb.src = heroSrc;
        thumb.alt = heroAlt;
      });
    });
  });
})();
