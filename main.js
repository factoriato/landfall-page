// Landfall website: mobile nav, scroll reveal, and download buttons named for the visitor's OS.
(function () {
  "use strict";

  // "Download for Windows" etc., linking to that section of the download page (which starts the download for Mac and
  // Windows). Phones, tablets and unknown systems keep the plain "Download", which lists every platform.
  var platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "";
  // iPads ask for the desktop site and say "MacIntel"; touch gives them away.
  var mobile = /Android|iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.userAgentData && navigator.userAgentData.mobile) ||
    (/^Mac/.test(platform) && navigator.maxTouchPoints > 1);
  var os = mobile ? null : /^Win/i.test(platform) ? "windows" : /^Mac/i.test(platform) ? "mac" : /Linux|X11/i.test(platform) ? "linux" : null;
  var osName = { mac: "Mac", windows: "Windows", linux: "Linux" }[os];
  if (osName) {
    document.querySelectorAll("a[data-download]").forEach(function (a) {
      a.href = "/landfall/download/#" + os;
      a.querySelector("span").textContent = "Download for " + osName;
    });
  }

  var nav = document.querySelector(".nav");
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("nav-menu");

  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  toggle.addEventListener("click", function () {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });
  menu.addEventListener("click", function (e) {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      setMenu(false);
      toggle.focus();
    }
  });

  function onScroll() {
    nav.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Scroll reveal
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("is-in"); });
  }
})();
