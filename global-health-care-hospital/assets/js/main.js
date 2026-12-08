/**
 * GLOBAL HEALTH CARE HOSPITAL — MAIN INTERACTION SCRIPT
 * Handles mobile navigation, mobile emergency dock, scroll reveals,
 * copy-to-clipboard address helper, and gallery lightbox modal.
 */
(function () {
  "use strict";

  var data = window.HOSPITAL_DATA || {};
  var icons = window.GHCH_ICONS || {};

  function initMobileNav() {
    var toggle = document.querySelector("[data-menu-toggle]");
    var drawer = document.querySelector("[data-mobile-drawer]");
    if (!toggle || !drawer) return;

    function setOpen(isOpen) {
      drawer.classList.toggle("is-open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
      );
      toggle.innerHTML = isOpen ? icons.x || "Close" : icons.menu || "Menu";
    }

    toggle.addEventListener("click", function () {
      var currentlyOpen = drawer.classList.contains("is-open");
      setOpen(!currentlyOpen);
    });

    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && drawer.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function initScrollReveal() {
    var items = document.querySelectorAll("[data-reveal]");
    if (!items.length) return;

    var prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      items.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );

    items.forEach(function (el) {
      observer.observe(el);
    });
  }

  function showToast(message) {
    var toast = document.getElementById("ghch-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "ghch-toast";
      toast.className = "toast-msg";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toast._hideTimer);
    toast._hideTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2600);
  }

  function initCopyButtons() {
    var buttons = document.querySelectorAll("[data-copy-text]");
    if (!buttons.length) return;

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var text = btn.getAttribute("data-copy-text");
        if (!text) return;

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(text)
            .then(function () {
              showToast("Hospital address copied to clipboard");
            })
            .catch(function () {
              showToast("Address: " + text);
            });
        } else {
          showToast("Address: " + text);
        }
      });
    });
  }

  function initGalleryLightbox() {
    var triggers = Array.prototype.slice.call(
      document.querySelectorAll("[data-gallery-trigger]")
    );
    if (!triggers.length) return;

    var lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-labelledby", "lightbox-title");
    lightbox.innerHTML = [
      '<div class="lightbox-dialog">',
      '  <button type="button" class="lightbox-close" aria-label="Close gallery preview">',
      icons.x || "&times;",
      "  </button>",
      '  <div class="lightbox-media" id="lightbox-media"></div>',
      '  <div class="lightbox-footer">',
      "    <div>",
      '      <span class="gallery-cat" id="lightbox-cat"></span>',
      '      <h3 class="gallery-title" id="lightbox-title" style="margin-bottom:4px;"></h3>',
      '      <p class="gallery-caption" id="lightbox-caption"></p>',
      "    </div>",
      '    <div class="lightbox-controls">',
      '      <button type="button" class="lightbox-btn" id="lightbox-prev" aria-label="Previous image">',
      icons.chevronLeft || "&lsaquo;",
      "      </button>",
      '      <button type="button" class="lightbox-btn" id="lightbox-next" aria-label="Next image">',
      icons.chevronRight || "&rsaquo;",
      "      </button>",
      "    </div>",
      "  </div>",
      "</div>"
    ].join("");
    document.body.appendChild(lightbox);

    var mediaEl = lightbox.querySelector("#lightbox-media");
    var catEl = lightbox.querySelector("#lightbox-cat");
    var titleEl = lightbox.querySelector("#lightbox-title");
    var captionEl = lightbox.querySelector("#lightbox-caption");
    var closeBtn = lightbox.querySelector(".lightbox-close");
    var prevBtn = lightbox.querySelector("#lightbox-prev");
    var nextBtn = lightbox.querySelector("#lightbox-next");

    var currentIndex = 0;
    var lastTrigger = null;

    function renderSlide(index) {
      currentIndex = (index + triggers.length) % triggers.length;
      var item = triggers[currentIndex];
      var cat = item.getAttribute("data-category") || "Hospital Gallery";
      var title = item.getAttribute("data-title") || "";
      var caption = item.getAttribute("data-caption") || "";
      var imgSrc = item.getAttribute("data-src") || "";

      catEl.textContent = cat + " (" + (currentIndex + 1) + " of " + triggers.length + ")";
      titleEl.textContent = title;
      captionEl.textContent = caption;

      if (imgSrc) {
        mediaEl.innerHTML = "";
        var img = document.createElement("img");
        img.src = imgSrc;
        img.alt = title;
        mediaEl.appendChild(img);
      } else {
        mediaEl.innerHTML = [
          '<div class="gallery-placeholder-graphic">',
          '  <div class="gallery-placeholder-icon" style="width:72px;height:72px;">',
          icons.camera || "",
          "  </div>",
          '  <span class="gallery-placeholder-label">Authentic Hospital Photo Pending — Placeholder</span>',
          '  <p style="max-width:460px;font-size:0.95rem;color:#334155;margin:8px 0 0;">',
          "    This slot is reserved for a verified photograph of <strong>" +
            title.replace(/</g, "&lt;") +
            "</strong> at Global Health Care Hospital, Tauru.",
          "  </p>",
          "</div>"
        ].join("");
      }
    }

    function openLightbox(index, triggerEl) {
      lastTrigger = triggerEl || document.activeElement;
      renderSlide(index);
      lightbox.classList.add("is-open");
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove("is-open");
      document.body.style.overflow = "";
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    }

    triggers.forEach(function (trigger, idx) {
      trigger.addEventListener("click", function () {
        openLightbox(idx, trigger);
      });
    });

    closeBtn.addEventListener("click", closeLightbox);
    prevBtn.addEventListener("click", function () {
      renderSlide(currentIndex - 1);
    });
    nextBtn.addEventListener("click", function () {
      renderSlide(currentIndex + 1);
    });

    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (!lightbox.classList.contains("is-open")) return;
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") renderSlide(currentIndex - 1);
      if (event.key === "ArrowRight") renderSlide(currentIndex + 1);
    });
  }

  function injectMobileDock() {
    if (document.querySelector(".mobile-emergency-dock")) return;
    var contact = data.contact || {};
    var primaryHref = contact.primaryPhoneHref || "tel:+919654147911";
    var mapsUrl =
      contact.googleMapsUrl ||
      "https://www.google.com/maps/place/Global+health+care+hospital,Tauru+Nuh/@28.204572,76.9545249,91m/data=!3m1!1e3!4m6!3m5!1s0x390d31c55c264a9f:0xadfef2dbcaa43a77!8m2!3d28.2045015!4d76.9545611!16s%2Fg%2F11j80hnrkh?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D";
    var waHref =
      contact.whatsappHref ||
      "https://wa.me/919654147911?text=Hello%20Global%20Health%20Care%20Hospital%2C%20I%20need%20assistance.";

    var dock = document.createElement("nav");
    dock.className = "mobile-emergency-dock";
    dock.setAttribute("aria-label", "Quick emergency actions");
    dock.innerHTML = [
      '<a class="dock-btn dock-btn--call" href="' + primaryHref + '">',
      icons.phone || "",
      "<span>Call Emergency</span></a>",
      '<a class="dock-btn dock-btn--maps" href="' +
        mapsUrl +
        '" target="_blank" rel="noopener noreferrer">',
      icons.navigation || "",
      "<span>Directions</span></a>",
      '<a class="dock-btn dock-btn--wa" href="' +
        waHref +
        '" target="_blank" rel="noopener noreferrer">',
      icons.messageCircle || "",
      "<span>WhatsApp</span></a>"
    ].join("");
    document.body.appendChild(dock);
  }

  document.addEventListener("DOMContentLoaded", function () {
    initMobileNav();
    injectMobileDock();
    initScrollReveal();
    initCopyButtons();
    initGalleryLightbox();
  });
})();
