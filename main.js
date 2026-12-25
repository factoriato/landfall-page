// Landfall website: mobile nav, scroll reveal, and download buttons named for the visitor's OS.
(function () {
  "use strict";

  // "Download for Windows" etc. downloads the visitor's file at once, with an "Other platforms" menu under it and the
  // first-launch tip once the download starts. Phones, tablets and unknown systems keep the plain "Download", which
  // opens the download page. Asset names come from scripts/release.sh in factoriato/landfall (download/index.html too).
  var RELEASE = "https://github.com/factoriato/landfall-page/releases/latest/download/";
  var PLATFORMS = {
    mac: { name: "Mac", files: [["Landfall.dmg", ".dmg · macOS 13+"]],
      tip: "The first time, macOS can&rsquo;t verify Landfall: click <strong>Done</strong>, then <strong>Open Anyway</strong> in System Settings › Privacy &amp; Security." },
    windows: { name: "Windows", files: [["Landfall-Setup-x64.exe", ".exe installer"], ["Landfall-x64.msi", ".msi for IT"]],
      tip: "If Windows says it protected your PC, click <strong>More info</strong>, then <strong>Run anyway</strong>. The installer isn&rsquo;t code-signed yet." },
    linux: { name: "Linux", files: [["Landfall-x86_64.AppImage", "AppImage"], ["Landfall-amd64.deb", ".deb for Debian, Ubuntu"]],
      tip: "Make the AppImage executable (Properties › Allow executing), then open it." }
  };
  var platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "";
  // iPads ask for the desktop site and say "MacIntel"; touch gives them away.
  var mobile = /Android|iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.userAgentData && navigator.userAgentData.mobile) ||
    (/^Mac/.test(platform) && navigator.maxTouchPoints > 1);
  var os = mobile ? null : /^Win/i.test(platform) ? "windows" : /^Mac/i.test(platform) ? "mac" : /Linux|X11/i.test(platform) ? "linux" : null;
  if (os) {
    document.querySelectorAll("a[data-download]").forEach(function (a) {
      var block = a.parentNode.parentNode;
      var other = block.querySelector("[data-download-other]");
      var started = block.querySelector("[data-download-started]");
      var menu = other.querySelector(".dl-menu");
      Object.keys(PLATFORMS).forEach(function (key) {
        PLATFORMS[key].files.forEach(function (file, i) {
          var link = document.createElement("a");
          link.href = RELEASE + file[0];
          link.dataset.os = key;
          link.innerHTML = PLATFORMS[key].name + " <span>" + file[1] + "</span>";
          if (key === os && !i) link.setAttribute("aria-current", "true");
          menu.appendChild(link);
        });
      });
      menu.insertAdjacentHTML("beforeend", '<hr><a class="dl-help" href="/landfall/download/">Requirements and install help</a>');
      other.hidden = false;

      function onDownload(key) {
        started.innerHTML = "<strong>Downloading Landfall for " + PLATFORMS[key].name + ".</strong> " + PLATFORMS[key].tip +
          ' <a href="/landfall/download/#' + key + '">Install help</a>';
        started.hidden = false;
        other.open = false;
      }
      a.href = RELEASE + PLATFORMS[os].files[0][0];
      a.querySelector("span").textContent = "Download for " + PLATFORMS[os].name;
      a.addEventListener("click", function () { onDownload(os); });
      menu.addEventListener("click", function (e) {
        var link = e.target.closest("a[data-os]");
        if (link) onDownload(link.dataset.os);
      });
    });
    document.addEventListener("click", function (e) {
      document.querySelectorAll("[data-download-other][open]").forEach(function (d) {
        if (!d.contains(e.target)) d.open = false;
      });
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
