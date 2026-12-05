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

  if (navDrawer) {
    navDrawer.addEventListener("click", (event) => {
      const link = event.target.closest("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (href.startsWith("#")) {
        setDrawerOpen(false);
      }
    });
  }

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

  // 5. Latest Releases & Dynamic Release Navigation (from releases.js)
  const releaseConfig = window.GHOST_LABS_RELEASES;
  if (releaseConfig && Array.isArray(releaseConfig.items) && releaseConfig.items.length > 0) {
    const fallbackUrl =
      typeof releaseConfig.fallbackUrl === "string" && releaseConfig.fallbackUrl.trim()
        ? releaseConfig.fallbackUrl.trim()
        : "https://github.com/phanisrikar231-svg";

    function resolveReleaseUrl(rawUrl) {
      return typeof rawUrl === "string" && rawUrl.trim() ? rawUrl.trim() : fallbackUrl;
    }

    function isExternalUrl(url) {
      return /^https?:\/\//i.test(url);
    }

    function applyHref(anchor, url) {
      anchor.setAttribute("href", url);
      if (isExternalUrl(url)) {
        anchor.setAttribute("target", "_blank");
        anchor.setAttribute("rel", "noopener noreferrer");
      }
    }

    // 5a. Quick-Jump Navigation Strip in #latest-releases
    const latestReleasesNav = document.getElementById("latestReleasesNav");
    if (latestReleasesNav) {
      const navFragment = document.createDocumentFragment();

      releaseConfig.items.forEach((item) => {
        const url = resolveReleaseUrl(item.releaseUrl);
        const link = document.createElement("a");
        link.className = "release-jump-link";
        applyHref(link, url);

        const label = document.createElement("span");
        label.textContent = item.shortName || item.name;

        const arrow = document.createElement("span");
        arrow.className = "release-jump-arrow";
        arrow.setAttribute("aria-hidden", "true");
        arrow.textContent = isExternalUrl(url) ? "\u2197" : "\u2192";

        link.append(label, arrow);
        navFragment.appendChild(link);
      });

      const canvasLink = document.createElement("a");
      canvasLink.className = "release-jump-link";
      canvasLink.setAttribute("href", "./ghost-canvas.html");
      const canvasLabel = document.createElement("span");
      canvasLabel.textContent = "Ghost Canvas Hub";
      const canvasArrow = document.createElement("span");
      canvasArrow.className = "release-jump-arrow";
      canvasArrow.setAttribute("aria-hidden", "true");
      canvasArrow.textContent = "\u2192";
      canvasLink.append(canvasLabel, canvasArrow);
      navFragment.appendChild(canvasLink);

      const allLink = document.createElement("a");
      allLink.className = "release-jump-link is-accent";
      applyHref(allLink, fallbackUrl);
      const allLabel = document.createElement("span");
      allLabel.textContent = "All GitHub Releases";
      const allArrow = document.createElement("span");
      allArrow.className = "release-jump-arrow";
      allArrow.setAttribute("aria-hidden", "true");
      allArrow.textContent = "\u2197";
      allLink.append(allLabel, allArrow);
      navFragment.appendChild(allLink);

      latestReleasesNav.replaceChildren(navFragment);
    }

    // 5b. Latest Releases Card Grid in #latest-releases
    const latestReleasesGrid = document.getElementById("latestReleasesGrid");
    if (latestReleasesGrid) {
      const gridFragment = document.createDocumentFragment();

      releaseConfig.items.forEach((item) => {
        const releaseUrl = resolveReleaseUrl(item.releaseUrl);
        const externalRelease = isExternalUrl(releaseUrl);

        const card = document.createElement("article");
        card.className = "release-card";
        if (item.id) {
          card.id = `release-${item.id}`;
        }

        const body = document.createElement("div");

        const top = document.createElement("div");
        top.className = "release-card-top";

        const logoLink = document.createElement("a");
        logoLink.className = "release-card-logo";
        applyHref(logoLink, releaseUrl);
        logoLink.setAttribute("aria-label", `Open ${item.name} latest release`);

        const logoImg = document.createElement("img");
        logoImg.src = item.logo;
        logoImg.alt = item.logoAlt || `${item.name} logo`;
        logoImg.loading = "lazy";
        logoLink.appendChild(logoImg);

        const headingGroup = document.createElement("div");
        headingGroup.className = "release-card-heading";

        const category = document.createElement("p");
        category.className = "release-card-category";
        category.textContent = item.category || "Ghost Labs Release";

        const title = document.createElement("h3");
        title.className = "release-card-title";
        title.textContent = item.name;

        const badge = document.createElement("span");
        badge.className = `state-label release-badge ${
          item.statusVariant === "live" ? "is-live" : "is-upcoming"
        }`;
        badge.textContent = item.version
          ? `${item.version} \u00b7 ${item.status}`
          : item.status || "Release";

        headingGroup.append(category, title, badge);
        top.append(logoLink, headingGroup);

        const summary = document.createElement("p");
        summary.className = "release-card-summary";
        summary.textContent = item.summary || "";

        body.append(top, summary);

        if (Array.isArray(item.highlights) && item.highlights.length > 0) {
          const specs = document.createElement("div");
          specs.className = "release-specs";

          item.highlights.forEach((spec) => {
            const cell = document.createElement("div");
            cell.className = "spec-cell";

            const specLabel = document.createElement("span");
            specLabel.textContent = spec.label;

            const specValue = document.createElement("strong");
            specValue.textContent = spec.value;

            cell.append(specLabel, specValue);
            specs.appendChild(cell);
          });

          body.appendChild(specs);
        }

        if (Array.isArray(item.downloads) && item.downloads.length > 0) {
          const dlGroup = document.createElement("div");
          dlGroup.className = "release-os-downloads";
          dlGroup.setAttribute("aria-label", `${item.name} direct installers`);

          item.downloads.forEach((dl) => {
            const dlLink = document.createElement("a");
            dlLink.className = "release-os-link";
            applyHref(dlLink, resolveReleaseUrl(dl.url));

            const osText = document.createElement("span");
            osText.textContent = dl.os;

            const dlArrow = document.createElement("span");
            dlArrow.className = "release-os-arrow";
            dlArrow.setAttribute("aria-hidden", "true");
            dlArrow.textContent = "\u2193";

            dlLink.append(osText, dlArrow);
            dlGroup.appendChild(dlLink);
          });

          body.appendChild(dlGroup);

          if (item.downloadNote) {
            const dlNote = document.createElement("p");
            dlNote.className = "release-download-note";
            dlNote.textContent = item.downloadNote;
            body.appendChild(dlNote);
          }
        }

        const actions = document.createElement("div");
        actions.className = "btn-row release-card-actions";

        const primaryBtn = document.createElement("a");
        primaryBtn.className = "btn btn-primary";
        applyHref(primaryBtn, releaseUrl);

        const primaryText = document.createElement("span");
        primaryText.textContent = item.releaseLabel || "Latest Release";
        const primaryArrow = document.createElement("span");
        primaryArrow.setAttribute("aria-hidden", "true");
        primaryArrow.textContent = externalRelease ? "\u2197" : "\u2192";
        primaryBtn.append(primaryText, primaryArrow);
        actions.appendChild(primaryBtn);

        if (item.repoUrl) {
          const repoUrl = resolveReleaseUrl(item.repoUrl);
          const repoBtn = document.createElement("a");
          repoBtn.className = "btn btn-secondary";
          applyHref(repoBtn, repoUrl);

          const repoText = document.createElement("span");
          repoText.textContent = item.repoLabel || "Source Code (GitHub)";
          const repoArrow = document.createElement("span");
          repoArrow.setAttribute("aria-hidden", "true");
          repoArrow.textContent = isExternalUrl(repoUrl) ? "\u2197" : "\u2192";
          repoBtn.append(repoText, repoArrow);
          actions.appendChild(repoBtn);
        }

        if (item.detailsUrl) {
          const secondaryBtn = document.createElement("a");
          secondaryBtn.className = "btn btn-quiet";
          applyHref(secondaryBtn, item.detailsUrl);
          secondaryBtn.textContent = item.detailsLabel || "Overview";
          actions.appendChild(secondaryBtn);
        }

        card.append(body, actions);
        gridFragment.appendChild(card);
      });

      latestReleasesGrid.replaceChildren(gridFragment);
    }

    // 5c. Slide-Out Drawer Latest Releases Quick Links
    const drawerReleasesList = document.getElementById("drawerReleasesList");
    if (drawerReleasesList) {
      const listFragment = document.createDocumentFragment();

      releaseConfig.items.forEach((item) => {
        const url = resolveReleaseUrl(item.releaseUrl);
        const li = document.createElement("li");
        const link = document.createElement("a");
        applyHref(link, url);

        const label = document.createElement("span");
        label.textContent = item.shortName || item.name;

        const arrow = document.createElement("span");
        arrow.setAttribute("aria-hidden", "true");
        arrow.textContent = isExternalUrl(url) ? "\u2197" : "\u2192";

        link.append(label, arrow);
        li.appendChild(link);
        listFragment.appendChild(li);
      });

      drawerReleasesList.replaceChildren(listFragment);
    }
  }
})();
