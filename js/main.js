/* ==========================================================================
   Shared site behavior (loaded on every page)
   - Mobile hamburger menu
   - Current year in footer
   - Labelled placeholder boxes for images that haven't been added yet
   ========================================================================== */

document.documentElement.classList.remove("no-js");

// ---- Mobile nav toggle ----
(function () {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  if (!toggle || !nav) return;

  function setOpen(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("is-open", open);
  }

  toggle.addEventListener("click", function () {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  // Close on Escape
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });

  // Close if the window is resized up to desktop width
  window.matchMedia("(min-width: 761px)").addEventListener("change", function (e) {
    if (e.matches) setOpen(false);
  });
})();

// ---- Footer year ----
document.querySelectorAll("[data-year]").forEach(function (el) {
  el.textContent = new Date().getFullYear();
});

// ---- Missing-image placeholders ----
// Any <img> inside an .img-frame that fails to load is replaced by a
// labelled box (label comes from the frame's data-label attribute).
function watchImage(img) {
  const frame = img.closest(".img-frame");
  if (!frame) return;
  const markMissing = function () { frame.classList.add("img-missing"); };
  if (img.complete && img.naturalWidth === 0) markMissing();
  img.addEventListener("error", markMissing);
  img.addEventListener("load", function () { frame.classList.remove("img-missing"); });
}
document.querySelectorAll(".img-frame img").forEach(watchImage);
