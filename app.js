/* ==========================================================================
   Ghost Labs — Multi-Page Vanilla JavaScript Controller
   Zero external dependencies • Zero telemetry
   ========================================================================== */

(() => {
  "use strict";

  // 1. Dynamic copyright year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(Math.max(2026, new Date().getFullYear()));
  }

  // 2. Left-Rail Slide-Out Navigation Drawer
  const drawerToggleBtn = document.getElementById("drawerToggleBtn");
  const drawerCloseBtn = document.getElementById("drawerCloseBtn");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const navDrawer = document.getElementById("navDrawer");

  function setDrawerOpen(open) {
    if (!navDrawer || !drawerBackdrop || !drawerToggleBtn) return;

    navDrawer.classList.toggle("is-open", open);
    navDrawer.setAttribute("aria-hidden", String(!open));
    drawerToggleBtn.setAttribute("aria-expanded", String(open));
    drawerBackdrop.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";

    if (open && drawerCloseBtn) {
      drawerCloseBtn.focus();
    } else if (!open) {
      drawerToggleBtn.focus();
    }
  }

  if (drawerToggleBtn) {
    drawerToggleBtn.addEventListener("click", () => {
      const isOpen = navDrawer && navDrawer.classList.contains("is-open");
      setDrawerOpen(!isOpen);
    });
  }

  if (drawerCloseBtn) {
    drawerCloseBtn.addEventListener("click", () => setDrawerOpen(false));
  }

  if (drawerBackdrop) {
    drawerBackdrop.addEventListener("click", () => setDrawerOpen(false));
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navDrawer && navDrawer.classList.contains("is-open")) {
      setDrawerOpen(false);
    }
  });

  // 3. Home Page (/01) Editorial Showcase Switcher
  const showcaseTabs = Array.from(document.querySelectorAll(".showcase-tab"));
  const showcaseNum = document.getElementById("showcaseNum");
  const showcaseProgress = document.getElementById("showcaseProgress");
  const showcaseCaption = document.getElementById("showcaseCaption");
  const showcaseLink = document.getElementById("showcaseLink");

  if (showcaseTabs.length > 0) {
    let currentIdx = 0;
    let timerId = null;
    let pinnedByUser = false;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function selectShowcase(index) {
      const total = showcaseTabs.length;
      const idx = ((index % total) + total) % total;
      currentIdx = idx;

      showcaseTabs.forEach((tab, i) => {
        const active = i === idx;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
      });

      const activeTab = showcaseTabs[idx];
      if (showcaseNum && activeTab.dataset.num) {
        showcaseNum.textContent = activeTab.dataset.num;
      }
      if (showcaseProgress) {
        showcaseProgress.style.width = `${(((idx + 1) / total) * 100).toFixed(2)}%`;
      }
      if (showcaseCaption && activeTab.dataset.caption) {
        showcaseCaption.textContent = activeTab.dataset.caption;
      }
      if (showcaseLink && activeTab.dataset.href && activeTab.dataset.cta) {
        showcaseLink.setAttribute("href", activeTab.dataset.href);
        showcaseLink.innerHTML = `${activeTab.dataset.cta} <span aria-hidden="true">&rarr;</span>`;
      }
    }

    function stopAutoCycle() {
      if (timerId !== null) {
        window.clearInterval(timerId);
        timerId = null;
      }
    }

    function startAutoCycle() {
      if (reducedMotion || pinnedByUser || showcaseTabs.length < 2) return;
      stopAutoCycle();
      timerId = window.setInterval(() => {
        selectShowcase(currentIdx + 1);
      }, 7500);
    }

    showcaseTabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => {
        pinnedByUser = true;
        stopAutoCycle();
        selectShowcase(idx);
      });

      tab.addEventListener("keydown", (event) => {
        if (event.key === "ArrowDown" || event.key === "ArrowRight") {
          event.preventDefault();
          pinnedByUser = true;
          stopAutoCycle();
          const next = (idx + 1) % showcaseTabs.length;
          selectShowcase(next);
          showcaseTabs[next].focus();
        } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
          event.preventDefault();
          pinnedByUser = true;
          stopAutoCycle();
          const prev = (idx - 1 + showcaseTabs.length) % showcaseTabs.length;
          selectShowcase(prev);
          showcaseTabs[prev].focus();
        }
      });
    });

    const showcaseLeft = document.querySelector(".showcase-left");
    if (showcaseLeft) {
      showcaseLeft.addEventListener("mouseenter", stopAutoCycle);
      showcaseLeft.addEventListener("mouseleave", startAutoCycle);
    }

    startAutoCycle();
  }

  // 4. One-Click Clipboard Copy (Ollama CLI & UPI ID)
  const copyToast = document.getElementById("copyToast");
  let toastTimer = null;

  async function writeClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }

    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-9999px";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    document.body.removeChild(area);
  }

  function showCopyToast(message) {
    if (!copyToast) return;
    copyToast.textContent = message;
    copyToast.hidden = false;

    if (toastTimer !== null) {
      window.clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(() => {
      copyToast.hidden = true;
    }, 2400);
  }

  document.querySelectorAll(".copy-btn").forEach((btn) => {
    const defaultLabel = btn.dataset.defaultLabel || btn.textContent.trim();

    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      if (!value) return;

      try {
        await writeClipboard(value);
        btn.classList.add("is-copied");
        btn.textContent = "Copied \u2713";
        showCopyToast(`Copied: ${value}`);

        window.setTimeout(() => {
          btn.classList.remove("is-copied");
          btn.textContent = defaultLabel;
        }, 2000);
      } catch (_error) {
        showCopyToast("Copy unavailable — please select text manually.");
      }
    });
  });
})();
