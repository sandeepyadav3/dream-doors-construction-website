/**
 * Dream Doors Constructions — Interactive App Logic (v3, Vanilla JS)
 * ------------------------------------------------------------------
 * Powers:
 * 1. 3D Matterport-style Scroll Walkthrough with Package-Tier-Specific Imagery
 *    (images visibly upgrade across Fundamental -> Superior -> Premium -> Grandeur)
 * 2. Interactive Full-Screen 360° Panoramic Room Viewer on every STOP
 *    (seamless mirrored cylindrical wraparound, drag + touch inertia, zoom, compass,
 *    auto-spin, and live in-viewer package & room switching)
 * 3. Flexible Package Comparison (Y-Axis default + multi-package picker)
 * 4. Branded Materials with public logos, Cost Calculator & WhatsApp Handoff
 */

(function () {
  "use strict";

  // State
  let activePackageId = "fundamental";
  let activeRoomIndex = 0;
  let autoTourTimer = null;

  // Comparison state (X-axis packages + single-open accordion category)
  let selectedComparePackages = new Set(PACKAGES.map((p) => p.id));
  let expandedCompareSection = null;
  let compareDiffOnly = false;

  let calcState = {
    sqft: 1200,
    floors: 3, // 1 = G, 2 = G+1, 3 = G+2, 4 = G+3, 5 = G+4
    packageId: "premium",
  };

  // 360° Panorama Viewer State
  const pano = {
    open: false,
    roomIndex: 0,
    yaw: 0,         // radians (0..2*PI)
    pitch: 0,       // -0.22..0.22
    velYaw: 0,
    zoom: 1.08,     // 1.0..1.75
    autoSpin: true,
    spinDir: 1,     // 1 = right, -1 = left
    dragging: false,
    lastX: 0,
    lastY: 0,
    rafId: null,
    seamCanvas: null, // pre-blended 2x mirrored seamless panoramic strip
    imgCache: new Map(),
  };

  // Helpers
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function formatINR(amount) {
    return "₹" + Math.round(amount).toLocaleString("en-IN");
  }

  function formatIndianShort(amount) {
    if (amount >= 10000000) {
      return "₹" + (amount / 10000000).toFixed(2) + " Cr";
    }
    return "₹" + (amount / 100000).toFixed(2) + " Lakhs";
  }

  function buildWhatsAppUrl(text) {
    return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
  }

  function getPackage(id) {
    return PACKAGES.find((p) => p.id === id) || PACKAGES[0];
  }

  function getRoomImageForPackage(room, pkgId) {
    if (room.imagesByPackage && room.imagesByPackage[pkgId]) {
      return room.imagesByPackage[pkgId];
    }
    return room.image;
  }

  function getRoomPanoImage(room, pkgId) {
    if (room.panosByPackage && room.panosByPackage[pkgId]) {
      return room.panosByPackage[pkgId];
    }
    return room.panoImage || room.image;
  }

  function svgIcon(name) {
    const icons = {
      helmet: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2z"/><path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5"/><path d="M4 15v-3a6 6 0 0 1 6-6h0"/><path d="M14 6h0a6 6 0 0 1 6 6v3"/></svg>`,
      blueprint: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>`,
      eye: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
      shield: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
      inhouse: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M12 13a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4Z"/><path d="M8.5 19c.4-2 1.8-3.2 3.5-3.2s3.1 1.2 3.5 3.2"/></svg>`,
      transparency: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><circle cx="11.5" cy="14.5" r="2.75"/><path d="m15.5 18.5-2-2"/><path d="M8 9h2"/></svg>`,
      quality: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-3.5 7-9V5.5L12 3 5 5.5V13c0 5.5 7 9 7 9Z"/><path d="m9 12 2 2 4-4"/></svg>`,
    };
    return icons[name] || icons.shield;
  }

  // 1. Header & Mobile Menu
  function initHeader() {
    const header = $("#siteHeader");
    const menuBtn = $("#mobileMenuBtn");
    const navLinks = $("#navLinks");

    const onScroll = () => {
      header.classList.toggle("scrolled", window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    menuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });

    const closeMobileMenu = () => {
      if (!navLinks.classList.contains("open")) return;
      navLinks.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    };

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("click", (e) => {
      if (!navLinks.classList.contains("open")) return;
      if (!navLinks.contains(e.target) && !menuBtn.contains(e.target)) {
        closeMobileMenu();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMobileMenu();
    });

    if (!SITE_CONFIG.showPlaceholderBadges) {
      document.body.classList.add("hide-placeholders");
    }

    $("#yearNow").textContent = new Date().getFullYear();
    $("#whatsappFab").href = buildWhatsAppUrl(
      "Hi Dream Doors Constructions, I'd like to discuss building a home in Bengaluru."
    );
  }

  // 2. Render Stats & USPs
  function renderStatsAndUsps() {
    const statsEl = $("#statsGrid");
    if (statsEl) statsEl.innerHTML = TRUST_STATS.map(
      (s) => `
      <div class="stat-item">
        <div class="stat-value">${s.value}</div>
        <div class="stat-label">
          ${s.label}
          ${s.isPlaceholder ? '<div style="margin-top:6px;"><span class="placeholder-tag">Placeholder</span></div>' : ""}
        </div>
      </div>`
    ).join("");

    const uspStage = $("#uspGrid");
    const dotsWrap = $("#whySliderDots");
    const prevBtn = $("#whyPrevBtn");
    const nextBtn = $("#whyNextBtn");
    if (uspStage) {
      let activeIdx = 0;
      const total = COMPANY_USPS.length;

      uspStage.innerHTML = COMPANY_USPS.map(
        (u, idx) => `
        <article class="why-ddc-card" data-usp-idx="${idx}" tabindex="0">
          <div class="why-ddc-num">0${idx + 1}</div>
          <div class="why-ddc-icon" aria-hidden="true">${svgIcon(u.icon)}</div>
          <h3>${u.title}</h3>
          <p>${u.description}</p>
        </article>`
      ).join("");

      const cards = $$(".why-ddc-card", uspStage);

      if (dotsWrap) {
        dotsWrap.innerHTML = COMPANY_USPS.map(
          (_, idx) =>
            `<button type="button" class="why-dot${idx === 0 ? " active" : ""}" data-usp-dot="${idx}" aria-label="Show highlight ${idx + 1}"></button>`
        ).join("");
      }
      const dots = dotsWrap ? $$(".why-dot", dotsWrap) : [];

      function updateSlider(nextIdx) {
        activeIdx = ((nextIdx % total) + total) % total;
        cards.forEach((card, i) => {
          card.classList.remove("is-active", "is-prev", "is-next");
          const diff = (i - activeIdx + total) % total;
          if (diff === 0) card.classList.add("is-active");
          else if (diff === 1) card.classList.add("is-next");
          else card.classList.add("is-prev");
        });
        dots.forEach((dot, i) => dot.classList.toggle("active", i === activeIdx));
      }

      cards.forEach((card, i) => {
        card.addEventListener("click", () => {
          if (i !== activeIdx) {
            updateSlider(i);
            restartTimer();
          }
        });
      });

      dots.forEach((dot, i) => {
        dot.addEventListener("click", () => {
          updateSlider(i);
          restartTimer();
        });
      });

      if (prevBtn) prevBtn.addEventListener("click", () => { updateSlider(activeIdx - 1); restartTimer(); });
      if (nextBtn) nextBtn.addEventListener("click", () => { updateSlider(activeIdx + 1); restartTimer(); });

      // Touch swipe support
      let touchStartX = 0;
      uspStage.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
      uspStage.addEventListener("touchend", (e) => {
        const dx = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(dx) > 40) {
          updateSlider(dx < 0 ? activeIdx + 1 : activeIdx - 1);
          restartTimer();
        }
      }, { passive: true });

      let timer = null;
      function restartTimer() {
        if (timer) clearInterval(timer);
        timer = setInterval(() => updateSlider(activeIdx + 1), 5200);
      }
      const wrapEl = $("#whySliderWrap");
      if (wrapEl) {
        wrapEl.addEventListener("mouseenter", () => { if (timer) clearInterval(timer); });
        wrapEl.addEventListener("mouseleave", restartTimer);
      }

      updateSlider(0);
      restartTimer();
    }
  }

  // ==========================================================================
  // 3. SIGNATURE: 3D Walkthrough Package Tour with Tier-Specific Visuals
  // ==========================================================================
  function renderPackageTourShell() {
    $("#packageTabs").innerHTML = PACKAGES.map(
      (pkg) => `
      <button type="button"
              class="pkg-tab ${pkg.id === activePackageId ? "active" : ""}"
              role="tab"
              aria-selected="${pkg.id === activePackageId}"
              data-pkg="${pkg.id}">
        <span>${pkg.name}</span>
        <span class="pkg-tab-price">${pkg.priceFormatted}/sqft</span>
      </button>`
    ).join("");

    $$(".pkg-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activePackageId = btn.dataset.pkg;
        updatePackageSelection(true);
      });
    });

    $("#tourRestartBtn").addEventListener("click", () => {
      stopAutoTour();
      jumpToRoom(0);
    });

    // 3D Background image layers
    $("#tourBgStack").innerHTML = TOUR_SECTIONS.map(
      (room, idx) => `
      <div class="tour-bg-layer"
           data-bg-index="${idx}"
           data-bg-room="${room.id}"
           style="transform-origin: ${room.focalOrigin}; opacity: ${idx === 0 ? 1 : 0};">
        <img src="${getRoomImageForPackage(room, activePackageId)}"
             alt="${room.name} — ${room.roomTitle}"
             loading="${idx < 3 ? "eager" : "lazy"}" />
      </div>`
    ).join("");

    // Render the 8 scrolling room chapters with per-stop 360° View button
    $("#tourChapters").innerHTML = TOUR_SECTIONS.map(
      (room, idx) => `
      <div class="tour-chapter ${idx === 0 ? "active" : ""}" id="room-${room.id}" data-room-index="${idx}" data-room="${room.id}">
        <article class="tour-card">
          <div class="tour-card-top">
            <span class="tour-card-step">STOP ${room.step} OF 08 &middot; ${room.name.toUpperCase()}</span>
            <span class="tour-card-pkg-chip" data-card-pkg-chip></span>
          </div>
          <div class="tour-card-head-row">
            <h3>${room.roomTitle}</h3>
            <button type="button" class="card-360-btn" data-open-360="${idx}" title="Explore ${room.name} in 360°">
              &#8635; 360&deg; View
            </button>
          </div>
          <p class="tour-card-sub">${room.roomCaption}</p>
        </article>
      </div>`
    ).join("");

    // Wire per-stop 360° View buttons (use getAttribute since data-open-360 contains a digit after hyphen)
    $$("[data-open-360]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.getAttribute("data-open-360"), 10);
        openPanoModal(Number.isNaN(idx) ? activeRoomIndex : idx, 1);
      });
    });

    $("#tourHud360Btn").addEventListener("click", () => {
      openPanoModal(activeRoomIndex, 1);
    });

    $("#hotspotPanLeft").addEventListener("click", () => {
      openPanoModal(activeRoomIndex, -1);
    });

    $("#hotspotOpen360").addEventListener("click", () => {
      openPanoModal(activeRoomIndex, 1);
    });

    $("#hotspotPanRight").addEventListener("click", () => {
      openPanoModal(activeRoomIndex, 1);
    });

    // Interactive SVG Mini-Floorplan clicks
    $$(".fp-room").forEach((rect) => {
      rect.addEventListener("click", () => {
        stopAutoTour();
        const idx = TOUR_SECTIONS.findIndex((r) => r.id === rect.dataset.fpRoom);
        if (idx >= 0) jumpToRoom(idx);
      });
    });

    $("#tourHotspotPuck").addEventListener("click", () => {
      stopAutoTour();
      const nextIdx = (activeRoomIndex + 1) % TOUR_SECTIONS.length;
      jumpToRoom(nextIdx);
    });

    $("#tourPrevBtn").addEventListener("click", () => {
      stopAutoTour();
      jumpToRoom(Math.max(0, activeRoomIndex - 1));
    });

    $("#tourNextBtn").addEventListener("click", () => {
      stopAutoTour();
      jumpToRoom((activeRoomIndex + 1) % TOUR_SECTIONS.length);
    });

    $("#tourAutoBtn").addEventListener("click", () => {
      if (autoTourTimer) stopAutoTour();
      else startAutoTour();
    });

    updatePackageSelection(false);
    updateRoomHUD(0);
    init3DWalkthroughEngine();
  }

  function jumpToRoom(idx) {
    const room = TOUR_SECTIONS[idx];
    if (!room) return;
    const target = document.getElementById(`room-${room.id}`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function startAutoTour() {
    const btn = $("#tourAutoBtn");
    btn.innerHTML = "&#10074;&#10074; Pause Tour";
    const nextIdx = (activeRoomIndex + 1) % TOUR_SECTIONS.length;
    jumpToRoom(nextIdx);

    autoTourTimer = setInterval(() => {
      if (activeRoomIndex >= TOUR_SECTIONS.length - 1) {
        stopAutoTour();
        return;
      }
      jumpToRoom(activeRoomIndex + 1);
    }, 3800);
  }

  function stopAutoTour() {
    if (autoTourTimer) {
      clearInterval(autoTourTimer);
      autoTourTimer = null;
      $("#tourAutoBtn").innerHTML = "&#9654; Auto-Tour";
    }
  }

  function updatePackageSelection(animateTransition) {
    const pkg = getPackage(activePackageId);

    $$(".pkg-tab").forEach((btn) => {
      const isActive = btn.dataset.pkg === pkg.id;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    // Update Tier Visual Badge
    $("#tierVisualText").textContent = `${pkg.name} Tier Visuals (${pkg.priceFormatted}/sqft)`;

    // Show "Start Over" button whenever user is past Stop 01
    $("#tourRestartBtn").classList.toggle("visible", activeRoomIndex > 0);

    // Swap room background images smoothly to match package tier grandeur
    TOUR_SECTIONS.forEach((room, idx) => {
      const layerImg = $(`.tour-bg-layer[data-bg-index="${idx}"] img`);
      const nextSrc = getRoomImageForPackage(room, pkg.id);
      if (layerImg && layerImg.getAttribute("src") !== nextSrc) {
        if (animateTransition) {
          layerImg.classList.add("swapping");
          setTimeout(() => {
            layerImg.setAttribute("src", nextSrc);
            layerImg.onload = () => layerImg.classList.remove("swapping");
            setTimeout(() => layerImg.classList.remove("swapping"), 280);
          }, 140);
        } else {
          layerImg.setAttribute("src", nextSrc);
        }
      }
    });

    // Update Brochure 5-column summary
    $("#pkgSummaryTagline").textContent = pkg.tagline;



    $$("[data-card-pkg-chip]").forEach((chip) => {
      chip.textContent = `${pkg.name} · ${pkg.priceFormatted}/sqft`;
    });

    if (animateTransition) {
      $$(".tour-card").forEach((card) => {
        card.classList.remove("pulse");
        void card.offsetWidth;
        card.classList.add("pulse");
      });
    }
  }

  function updateRoomHUD(idx) {
    activeRoomIndex = idx;
    const room = TOUR_SECTIONS[idx] || TOUR_SECTIONS[0];

    $$(".tour-chapter").forEach((ch, i) => {
      ch.classList.toggle("active", i === idx);
    });

    $("#hudStep").textContent = `ROOM ${room.step} OF 08`;
    $("#hudTitle").textContent = room.roomTitle;
    $("#hudDesc").textContent = room.roomCaption;
    $("#activeRoomLabel").textContent = `${room.step} / 08 · ${room.name}`;
    $("#tourRestartBtn").classList.toggle("visible", idx > 0);

    const cluster = $("#tourHotspotCluster");
    cluster.style.left = `${room.hotspotPos.x}%`;
    cluster.style.top = `${room.hotspotPos.y}%`;
    $("#puckLabel").innerHTML = `${room.nextLabel} &rarr;`;

    $$(".fp-room").forEach((el) => {
      el.classList.toggle("active", el.dataset.fpRoom === room.id);
    });
    const marker = $("#fpCameraMarker");
    if (marker && room.floorplanPos) {
      marker.setAttribute(
        "transform",
        `translate(${room.floorplanPos.x}, ${room.floorplanPos.y}) rotate(${room.floorplanPos.angle})`
      );
    }
  }

  function init3DWalkthroughEngine() {
    const chapters = $$(".tour-chapter");
    const bgLayers = $$(".tour-bg-layer");
    const rig = $("#tour3dRig");
    const stickyBg = $("#tourStickyBg");

    let ticking = false;

    function updateCameraFromScroll() {
      ticking = false;
      const vh = window.innerHeight || 800;
      const focusY = window.innerWidth <= 900 ? vh * 0.72 : vh * 0.48;

      const centers = chapters.map((ch) => {
        const rect = ch.getBoundingClientRect();
        return rect.top + rect.height * 0.5;
      });

      let currentIdx = 0;
      let progress = 0;

      if (focusY <= centers[0]) {
        currentIdx = 0;
        progress = 0;
      } else if (focusY >= centers[centers.length - 1]) {
        currentIdx = centers.length - 1;
        progress = 0;
      } else {
        for (let i = 0; i < centers.length - 1; i++) {
          if (focusY >= centers[i] && focusY <= centers[i + 1]) {
            currentIdx = i;
            const span = Math.max(1, centers[i + 1] - centers[i]);
            progress = Math.max(0, Math.min(1, (focusY - centers[i]) / span));
            break;
          }
        }
      }

      const hudIdx = progress > 0.52 ? Math.min(TOUR_SECTIONS.length - 1, currentIdx + 1) : currentIdx;
      if (hudIdx !== activeRoomIndex) {
        updateRoomHUD(hudIdx);
      }

      const blend = Math.max(0, Math.min(1, (progress - 0.32) / 0.56));
      const easedBlend = blend * blend * (3 - 2 * blend);

      bgLayers.forEach((layer, i) => {
        if (i === currentIdx) {
          const scale = 1.0 + progress * 0.24;
          const opacity = 1 - easedBlend;
          const blur = easedBlend > 0.05 ? (easedBlend * 3.2).toFixed(2) : 0;
          layer.style.opacity = opacity.toFixed(3);
          layer.style.transform = `scale(${scale.toFixed(4)})`;
          layer.style.filter = blur > 0 ? `blur(${blur}px)` : "none";
          layer.style.zIndex = "2";
        } else if (i === currentIdx + 1 && blend > 0) {
          const scale = 0.93 + easedBlend * 0.07;
          const blur = ((1 - easedBlend) * 2.2).toFixed(2);
          layer.style.opacity = easedBlend.toFixed(3);
          layer.style.transform = `scale(${scale.toFixed(4)})`;
          layer.style.filter = blur > 0.15 ? `blur(${blur}px)` : "none";
          layer.style.zIndex = "3";
        } else {
          layer.style.opacity = "0";
          layer.style.transform = "scale(0.95)";
          layer.style.filter = "none";
          layer.style.zIndex = "1";
        }
      });
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateCameraFromScroll);
        }
      },
      { passive: true }
    );
    window.addEventListener("resize", () => requestAnimationFrame(updateCameraFromScroll));
    updateCameraFromScroll();

    if (window.matchMedia("(pointer: fine)").matches) {
      stickyBg.addEventListener("mousemove", (e) => {
        const rect = stickyBg.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        const rotY = (-nx * 3.2).toFixed(2);
        const rotX = (ny * 2.2).toFixed(2);
        const tx = (-nx * 14).toFixed(1);
        const ty = (-ny * 10).toFixed(1);
        rig.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
      });
      stickyBg.addEventListener("mouseleave", () => {
        rig.style.transform = "translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg)";
      });
    }

    window.addEventListener("wheel", stopAutoTour, { passive: true });
    window.addEventListener("touchstart", stopAutoTour, { passive: true });
  }

  // ==========================================================================
  // 4. NEW: Interactive 360° Panoramic Room Viewer (HTML5 Canvas)
  // ==========================================================================
  function initPanoModal() {
    const modal = $("#panoModal");
    const wrap = $("#panoCanvasWrap");
    const hint = $("#panoDragHint");

    $("#panoCloseBtn").addEventListener("click", closePanoModal);

    $("#panoPrevStop").addEventListener("click", () => {
      pano.roomIndex = (pano.roomIndex - 1 + TOUR_SECTIONS.length) % TOUR_SECTIONS.length;
      loadPanoRoom();
    });

    $("#panoNextStop").addEventListener("click", () => {
      pano.roomIndex = (pano.roomIndex + 1) % TOUR_SECTIONS.length;
      loadPanoRoom();
    });

    $("#panoAutoSpin").addEventListener("click", (e) => {
      pano.autoSpin = !pano.autoSpin;
      e.currentTarget.classList.toggle("active", pano.autoSpin);
    });

    $("#panoZoomIn").addEventListener("click", () => {
      pano.zoom = Math.min(1.8, pano.zoom + 0.16);
    });

    $("#panoZoomOut").addEventListener("click", () => {
      pano.zoom = Math.max(1.0, pano.zoom - 0.16);
    });

    $("#panoResetBtn").addEventListener("click", () => {
      pano.yaw = 0;
      pano.pitch = 0;
      pano.zoom = 1.08;
      pano.velYaw = 0;
    });

    // Mouse Drag
    wrap.addEventListener("mousedown", (e) => {
      pano.dragging = true;
      pano.autoSpin = false;
      $("#panoAutoSpin").classList.remove("active");
      pano.lastX = e.clientX;
      pano.lastY = e.clientY;
      pano.velYaw = 0;
      wrap.classList.add("dragging");
      hint.classList.add("hidden");
    });

    window.addEventListener("mousemove", (e) => {
      if (!pano.open || !pano.dragging) return;
      const dx = e.clientX - pano.lastX;
      const dy = e.clientY - pano.lastY;
      pano.lastX = e.clientX;
      pano.lastY = e.clientY;
      pano.yaw -= dx * 0.0038;
      pano.velYaw = -dx * 0.0032;
      pano.pitch = Math.max(-0.22, Math.min(0.22, pano.pitch - dy * 0.0018));
    });

    window.addEventListener("mouseup", () => {
      if (!pano.dragging) return;
      pano.dragging = false;
      wrap.classList.remove("dragging");
    });

    // Touch Drag
    wrap.addEventListener("touchstart", (e) => {
      if (e.touches.length !== 1) return;
      pano.dragging = true;
      pano.autoSpin = false;
      $("#panoAutoSpin").classList.remove("active");
      pano.lastX = e.touches[0].clientX;
      pano.lastY = e.touches[0].clientY;
      pano.velYaw = 0;
      hint.classList.add("hidden");
    }, { passive: true });

    wrap.addEventListener("touchmove", (e) => {
      if (!pano.open || !pano.dragging || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - pano.lastX;
      const dy = e.touches[0].clientY - pano.lastY;
      pano.lastX = e.touches[0].clientX;
      pano.lastY = e.touches[0].clientY;
      pano.yaw -= dx * 0.0046;
      pano.velYaw = -dx * 0.0038;
      pano.pitch = Math.max(-0.22, Math.min(0.22, pano.pitch - dy * 0.002));
    }, { passive: true });

    wrap.addEventListener("touchend", () => {
      pano.dragging = false;
    });

    // Wheel Zoom
    wrap.addEventListener("wheel", (e) => {
      if (!pano.open) return;
      e.preventDefault();
      pano.zoom = Math.max(1.0, Math.min(1.8, pano.zoom - e.deltaY * 0.0008));
    }, { passive: false });

    // Keyboard shortcuts
    window.addEventListener("keydown", (e) => {
      if (!pano.open) return;
      if (e.key === "Escape") closePanoModal();
      if (e.key === "ArrowLeft") { pano.autoSpin = false; pano.velYaw = -0.025; }
      if (e.key === "ArrowRight") { pano.autoSpin = false; pano.velYaw = 0.025; }
    });

    window.addEventListener("resize", () => {
      if (pano.open) resizePanoCanvas();
    });
  }

  function renderPanoPackagePills() {
    const wrap = $("#panoPkgPills");
    if (!wrap) return;
    wrap.innerHTML = PACKAGES.map(
      (p) => `
      <button type="button" class="pano-pkg-btn ${p.id === activePackageId ? "active" : ""}" data-pano-pkg="${p.id}">
        ${p.name}
      </button>`
    ).join("");

    wrap.querySelectorAll(".pano-pkg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activePackageId = btn.dataset.panoPkg;
        updatePackageSelection(false);
        renderPanoPackagePills();
        loadPanoRoom();
      });
    });
  }

  function openPanoModal(roomIdx, initialDir = 1) {
    stopAutoTour();
    pano.roomIndex = roomIdx;
    pano.open = true;
    pano.yaw = Math.PI * 0.25; // Start facing the main focal wall
    pano.pitch = 0;
    pano.spinDir = initialDir < 0 ? -1 : 1;
    pano.velYaw = initialDir < 0 ? -0.018 : (initialDir > 0 ? 0.014 : 0);
    pano.zoom = 1.06;
    pano.autoSpin = true;

    $("#panoAutoSpin").classList.add("active");
    $("#panoDragHint").classList.remove("hidden");
    $("#panoModal").classList.add("open");
    document.body.classList.add("modal-open");

    renderPanoPackagePills();
    resizePanoCanvas();
    loadPanoRoom();
    startPanoRenderLoop();
  }

  function closePanoModal() {
    pano.open = false;
    $("#panoModal").classList.remove("open");
    document.body.classList.remove("modal-open");
    if (pano.rafId) {
      cancelAnimationFrame(pano.rafId);
      pano.rafId = null;
    }
  }

  function resizePanoCanvas() {
    const canvas = $("#panoCanvas");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
  }

  // Builds a true non-mirrored 360° cylindrical strip from our 4:1 full-room panorama
  // with a subtle 3.5% alpha cross-fade only at the wrap seam (zero mirroring!)
  function buildCylindricalStrip(img) {
    const w = img.naturalWidth;
    const h = img.naturalHeight;
    const blendW = Math.max(24, Math.floor(w * 0.035));
    const outW = w - blendW;

    const c = document.createElement("canvas");
    c.width = outW;
    c.height = h;
    const ctx = c.getContext("2d");

    // Draw the full non-mirrored panorama
    ctx.drawImage(img, 0, 0, outW, h, 0, 0, outW, h);

    // Softly feather the last blendW pixels over the leftmost blendW pixels so 360° wraps smoothly
    const temp = document.createElement("canvas");
    temp.width = blendW;
    temp.height = h;
    const tctx = temp.getContext("2d");
    tctx.drawImage(img, outW, 0, blendW, h, 0, 0, blendW, h);
    tctx.globalCompositeOperation = "destination-in";
    const grad = tctx.createLinearGradient(0, 0, blendW, 0);
    grad.addColorStop(0, "rgba(0,0,0,1)");
    grad.addColorStop(1, "rgba(0,0,0,0)");
    tctx.fillStyle = grad;
    tctx.fillRect(0, 0, blendW, h);

    ctx.drawImage(temp, 0, 0);
    return c;
  }

  function loadPanoRoom() {
    const targetIdx = pano.roomIndex;
    const targetPkg = activePackageId;
    const room = TOUR_SECTIONS[targetIdx] || TOUR_SECTIONS[0];
    const pkg = getPackage(targetPkg);
    const src = getRoomPanoImage(room, targetPkg);

    $("#panoEyebrow").textContent = `360° FULL-ROOM PANORAMA · STOP ${room.step} OF 08 · ${pkg.name.toUpperCase()} (${pkg.priceFormatted}/SQFT)`;
    $("#panoTitle").textContent = `${room.name} — ${room.roomTitle}`;

    if (pano.imgCache.has(src)) {
      pano.seamCanvas = pano.imgCache.get(src);
      return;
    }

    // Clear previous panorama immediately while loading the new tier/room
    pano.seamCanvas = null;
    const canvas = $("#panoCanvas");
    if (canvas) {
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#0B0A09";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    const img = new Image();
    img.onload = () => {
      const strip = buildCylindricalStrip(img);
      pano.imgCache.set(src, strip);
      if (pano.open && pano.roomIndex === targetIdx && activePackageId === targetPkg) {
        pano.seamCanvas = strip;
      }
    };
    img.src = src;
  }

  function startPanoRenderLoop() {
    const canvas = $("#panoCanvas");
    const ctx = canvas.getContext("2d");
    const dirs = ["NORTH", "NORTH-EAST", "EAST", "SOUTH-EAST", "SOUTH", "SOUTH-WEST", "WEST", "NORTH-WEST"];

    function frame() {
      if (!pano.open) return;

      if (pano.autoSpin && !pano.dragging) {
        pano.yaw += 0.0014 * pano.spinDir + pano.velYaw;
        pano.velYaw *= 0.90;
        if (Math.abs(pano.velYaw) < 0.0001) pano.velYaw = 0;
      } else if (!pano.dragging) {
        pano.yaw += pano.velYaw;
        pano.velYaw *= 0.93;
        if (Math.abs(pano.velYaw) < 0.0001) pano.velYaw = 0;
      }

      // Normalize yaw to [0, 2*PI)
      const twoPi = Math.PI * 2;
      pano.yaw = ((pano.yaw % twoPi) + twoPi) % twoPi;

      // Update compass HUD
      const deg = Math.round((pano.yaw / twoPi) * 360) % 360;
      $("#panoCompassDeg").textContent = `${deg}°`;
      $("#panoCompassDir").textContent = dirs[Math.round(deg / 45) % 8];

      // Render cylindrical slice onto canvas
      if (pano.seamCanvas) {
        const cw = canvas.width;
        const ch = canvas.height;
        const sw = pano.seamCanvas.width;
        const sh = pano.seamCanvas.height;

        // Maintain comfortable vertical framing with zoom & pitch
        const drawH = ch * pano.zoom;
        const scale = drawH / sh;
        const drawW = sw * scale;

        const offsetY = (ch - drawH) * 0.5 + pano.pitch * ch * 0.65;
        const clampedY = Math.min(0, Math.max(ch - drawH, offsetY));
        const offsetX = -((pano.yaw / twoPi) * drawW);

        ctx.clearRect(0, 0, cw, ch);
        // Tile horizontally across the viewport for infinite seamless 360° wrap
        let x = offsetX;
        while (x > 0) x -= drawW;
        while (x < cw) {
          ctx.drawImage(pano.seamCanvas, x, clampedY, drawW, drawH);
          x += drawW;
        }
      }

      pano.rafId = requestAnimationFrame(frame);
    }

    if (pano.rafId) cancelAnimationFrame(pano.rafId);
    pano.rafId = requestAnimationFrame(frame);
  }

  // ==========================================================================
  // 5. Side-by-Side Package Comparison (X-Axis + Exclusive Collapsible Panels)
  // ==========================================================================
  function initComparison() {
    renderPackagePickerPills();

    $("#diffOnlyToggle").addEventListener("change", (e) => {
      compareDiffOnly = e.target.checked;
      renderComparisonTable();
    });

    renderComparisonTable();
  }

  function renderPackagePickerPills() {
    const wrap = $("#pkgPickerPills");
    const allSelected = selectedComparePackages.size === PACKAGES.length;

    wrap.innerHTML =
      PACKAGES.map((p) => {
        const isSel = selectedComparePackages.has(p.id);
        return `
        <button type="button" class="pkg-pick-chip ${isSel ? "selected" : ""}" data-pick-pkg="${p.id}" aria-pressed="${isSel}">
          <span class="pick-check">${isSel ? "✓" : ""}</span>
          <span>${p.name}</span>
          <span style="opacity:0.72; font-weight:500;">${p.priceFormatted}</span>
        </button>`;
      }).join("") +
      (!allSelected
        ? `<button type="button" class="pkg-pick-reset" id="pkgPickAllBtn">Select All 4</button>`
        : "");

    wrap.querySelectorAll(".pkg-pick-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.pickPkg;
        if (selectedComparePackages.has(id)) {
          if (selectedComparePackages.size > 1) {
            selectedComparePackages.delete(id);
          }
        } else {
          selectedComparePackages.add(id);
        }
        renderPackagePickerPills();
        renderComparisonTable();
      });
    });

    const resetBtn = $("#pkgPickAllBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        selectedComparePackages = new Set(PACKAGES.map((p) => p.id));
        renderPackagePickerPills();
        renderComparisonTable();
      });
    }
  }

  function renderComparisonTable() {
    const activePackages = PACKAGES.filter((p) => selectedComparePackages.has(p.id));
    const grid = $("#compareCardsGrid");
    if (!grid) return;

    grid.style.setProperty("--compare-cols", String(Math.min(4, Math.max(1, activePackages.length))));

    const chevronSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`;

    grid.innerHTML = activePackages
      .map((pkg) => {
        const categoriesHtml = TOUR_SECTIONS.map((sec) => {
          const isOpen = expandedCompareSection === sec.id;
          const baseItems = PACKAGES[0].sections[sec.id] || [];

          let panelHtml = "";
          if (isOpen) {
            const rows = [];
            baseItems.forEach((item, idx) => {
              const vals = activePackages.map((p) =>
                p.sections[sec.id][idx] ? p.sections[sec.id][idx].value : "—"
              );
              const allSame =
                activePackages.length > 1 &&
                vals.every((v) => v.toLowerCase() === vals[0].toLowerCase());
              if (compareDiffOnly && allSame) return;

              const spec = pkg.sections[sec.id][idx];
              rows.push(`
                <tr>
                  <td>${item.label}</td>
                  <td>${spec ? spec.value : "—"}</td>
                </tr>`);
            });

            panelHtml =
              rows.length > 0
                ? `<div class="pkg-acc-panel"><table class="pkg-spec-mini-table"><tbody>${rows.join("")}</tbody></table></div>`
                : `<div class="pkg-acc-panel"><p class="pkg-acc-empty">Identical across selected packages.</p></div>`;
          }

          return `
            <div class="pkg-acc-item ${isOpen ? "open" : ""}">
              <button type="button"
                      class="pkg-acc-trigger"
                      data-acc-sec="${sec.id}"
                      aria-expanded="${isOpen}">
                <span>${sec.name}</span>
                <span class="pkg-acc-arrow" aria-hidden="true">${chevronSvg}</span>
              </button>
              ${panelHtml}
            </div>`;
        }).join("");

        return `
          <article class="pkg-compare-card">
            <header class="pkg-compare-head">
              <h3 class="pkg-compare-title">${pkg.name} Package</h3>
              <span class="pkg-compare-badge">(${pkg.badge})</span>
              <div class="pkg-compare-price">${pkg.priceFormatted} / Sq.Ft.</div>
            </header>
            <div class="pkg-compare-body">
              ${categoriesHtml}
            </div>
            <footer class="pkg-compare-foot">
              <button type="button" class="pkg-enquire-btn" data-enquire-pkg="${pkg.id}">
                Enquire Now
              </button>
            </footer>
          </article>`;
      })
      .join("");

    // Synchronized exclusive accordion: clicking a category in any card collapses others & opens it in ALL cards
    grid.querySelectorAll(".pkg-acc-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const secId = btn.dataset.accSec;
        expandedCompareSection = expandedCompareSection === secId ? null : secId;
        renderComparisonTable();
      });
    });

    // Wire per-package Enquire Now button -> WhatsApp
    grid.querySelectorAll(".pkg-enquire-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pkg = getPackage(btn.dataset.enquirePkg);
        const msg = `Hi Dream Doors Constructions, I'd like to enquire about your ${pkg.name} Package (${pkg.priceFormatted}/sq.ft) for my home construction in Bengaluru.`;
        window.open(buildWhatsAppUrl(msg), "_blank", "noopener");
      });
    });
  }

  // 6. Construction Cost Calculator
  function initCalculator() {
    const pkgWrap = $("#calcPkgCards");
    pkgWrap.innerHTML = PACKAGES.map(
      (p) => `
      <button type="button" class="calc-pkg-option ${p.id === calcState.packageId ? "active" : ""}" data-calc-pkg="${p.id}">
        <div class="calc-pkg-name">${p.name}</div>
        <div class="calc-pkg-rate">${p.priceFormatted} / sq.ft</div>
      </button>`
    ).join("");

    const rangeEl = $("#calcSqftRange");
    const inputEl = $("#calcSqftInput");
    const floorsEl = $("#calcFloors");

    const floorLabel = (count) => (count <= 1 ? "G" : `G+${count - 1}`);

    const syncSqft = (val, updateInput = true) => {
      const parsed = Number(val);
      const clamped = Math.max(300, Math.min(20000, isNaN(parsed) || parsed <= 0 ? 300 : parsed));
      calcState.sqft = clamped;
      rangeEl.value = Math.min(5000, Math.max(400, clamped));
      if (updateInput) inputEl.value = clamped;
      $$(".preset-btn").forEach((b) => b.classList.toggle("active", Number(b.dataset.sqft) === clamped));
      updateCalculatorUI();
    };

    rangeEl.addEventListener("input", (e) => syncSqft(e.target.value, true));
    inputEl.addEventListener("input", (e) => {
      if (e.target.value === "") return;
      syncSqft(e.target.value, false);
    });
    inputEl.addEventListener("blur", (e) => syncSqft(e.target.value, true));

    floorsEl.addEventListener("change", (e) => {
      calcState.floors = Math.max(1, Number(e.target.value) || 1);
      updateCalculatorUI();
    });

    $$(".preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.floors) {
          calcState.floors = Number(btn.dataset.floors);
          floorsEl.value = String(calcState.floors);
        }
        syncSqft(btn.dataset.sqft, true);
      });
    });

    $$(".calc-pkg-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        calcState.packageId = btn.dataset.calcPkg;
        $$(".calc-pkg-option").forEach((b) =>
          b.classList.toggle("active", b.dataset.calcPkg === calcState.packageId)
        );
        updateCalculatorUI();
      });
    });

    $("#calcWhatsAppBtn").addEventListener("click", () => {
      const pkg = getPackage(calcState.packageId);
      const totalArea = calcState.sqft * calcState.floors;
      const total = totalArea * pkg.price;
      const msg = `Hi Dream Doors Constructions, I used your Cost Calculator:\n• Area per Floor: ${calcState.sqft.toLocaleString("en-IN")} sq.ft\n• Floors: ${calcState.floors} (${floorLabel(calcState.floors)})\n• Total Built-up Area: ${totalArea.toLocaleString("en-IN")} sq.ft\n• Package: ${pkg.name} (${pkg.priceFormatted}/sq.ft)\n• Estimated Cost: ${formatINR(total)}\n\nI'd love to discuss my Bengaluru project!`;
      window.open(buildWhatsAppUrl(msg), "_blank", "noopener");
    });

    updateCalculatorUI();
  }

  function updateCalculatorUI() {
    const pkg = getPackage(calcState.packageId);
    const floors = Math.max(1, Number(calcState.floors) || 1);
    const floorTag = floors <= 1 ? "G" : `G+${floors - 1}`;
    const totalArea = calcState.sqft * floors;
    const total = totalArea * pkg.price;
    const sumpItem = pkg.sections.miscellaneous.find((m) => m.label.toLowerCase().includes("sump"));

    $("#calcSqftDisplay").textContent = `${calcState.sqft.toLocaleString("en-IN")} sq.ft`;
    $("#calcTotalShort").textContent = formatIndianShort(total);
    $("#calcTotalExact").textContent = `Exact Estimate: ${formatINR(total)}`;
    $("#calcResPkg").textContent = pkg.name;
    $("#calcResRate").textContent = `${pkg.priceFormatted} / sq.ft`;
    $("#calcResFormula").textContent = `${calcState.sqft.toLocaleString("en-IN")} sq.ft × ${floors} ${floors === 1 ? "Floor" : "Floors"} (${floorTag})`;
    $("#calcResArea").textContent = `${totalArea.toLocaleString("en-IN")} sq.ft`;
    $("#calcResHeight").textContent = pkg.highlights.floorHeight;
    $("#calcResSump").textContent = sumpItem ? sumpItem.value.split(", ")[0] : "Customisable";
  }

  // 7. Brands, Process, Portfolio, Testimonials, FAQs, Contact
  function renderSupportingSections() {
    const renderBrandTiles = (isDuplicate) =>
      MATERIAL_BRANDS.map(
        (b) => `
        <div class="brand-tile"${isDuplicate ? ' aria-hidden="true"' : ""}>
          <div class="brand-logo-box">
            <img src="${b.logoUrl}"
                 alt="${isDuplicate ? "" : b.name + " logo"}"
                 loading="lazy"
                 referrerpolicy="no-referrer"
                 onerror="this.onerror=null; this.src='${b.fallbackLogo}';" />
          </div>
          <div class="brand-tile-meta">
            <div class="brand-tile-name">${b.name}</div>
            <div class="brand-tile-cat">${b.category}</div>
          </div>
        </div>`
      ).join("");
    $("#brandsGrid").innerHTML = renderBrandTiles(false) + renderBrandTiles(true);

    const storiesGrid = $("#testimonialsGrid");
    if (storiesGrid) {
      storiesGrid.innerHTML = TESTIMONIALS.map((t, idx) => {
        const isVideo = t.type === "video";
        const playOverlay = isVideo
          ? `<button type="button" class="story-play-btn" data-video-idx="${idx}" aria-label="Play homeowner testimonial video">
               <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                 <path d="M8 5v14l11-7z"/>
               </svg>
             </button>
             <span class="story-video-badge">&#9654; Video Story</span>`
          : "";
        return `
        <article class="story-card${isVideo ? " story-card-video" : ""}"${isVideo ? ` data-video-card="${idx}"` : ""}>
          const vidId = isVideo ? (t.youtubeId || "").trim() : "";
          const cardImg = vidId ? `https://img.youtube.com/vi/${encodeURIComponent(vidId)}/maxresdefault.jpg` : t.image;
          const imgFallback = vidId
            ? ` onerror="if(!this.dataset.fb){this.dataset.fb=1;this.src='https://img.youtube.com/vi/${encodeURIComponent(vidId)}/hqdefault.jpg';}else{this.onerror=null;this.src='${t.image}';}"`
            : "";
          return `
          <article class="story-card${isVideo ? " story-card-video" : ""}"${isVideo ? ` data-video-card="${idx}"` : ""}>
            <img class="story-bg" src="${cardImg}"${imgFallback} alt="${t.author} — ${t.location} home" loading="lazy" />
          <div class="story-scrim" aria-hidden="true"></div>
          ${playOverlay}
          <div class="story-content">
            <div class="story-location">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/>
              </svg>
              <span>${t.location}</span>
            </div>
            <div class="story-chips">
              <span class="story-chip">${t.pkg}</span>
              <span class="story-chip">${t.floors}</span>
            </div>
            <h3 class="story-author">${t.author}</h3>
            <p class="story-quote">${t.quote}</p>
          </div>
        </article>`;
      }).join("");

      const videoModal = $("#videoStoryModal");
      const videoFrame = $("#videoModalFrame");
      const videoClose = $("#videoModalClose");

      function closeVideoModal() {
        if (!videoModal || videoModal.hidden) return;
        videoModal.hidden = true;
        document.body.classList.remove("popup-open");
        if (videoFrame) videoFrame.innerHTML = "";
      }

      function openVideoStory(idx) {
        const item = TESTIMONIALS[idx];
        if (!item || !videoModal || !videoFrame) return;
        const vid = (item.youtubeId || "").trim();
        if (vid) {
          videoFrame.innerHTML = `<iframe src="https://www.youtube.com/embed/${encodeURIComponent(vid)}?autoplay=1&rel=0" title="${item.author}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
        } else {
          videoFrame.innerHTML = `
            <div class="video-placeholder-msg">
              <div class="video-placeholder-icon">&#9654;</div>
              <h3>Video Story Ready to Connect</h3>
              <p>Upload your 800&nbsp;MB testimonial video to <strong>YouTube</strong> (Public or Unlisted), then paste the video ID into <code>youtubeId</code> inside <code>data.js</code>.</p>
            </div>`;
        }
        videoModal.hidden = false;
        document.body.classList.add("popup-open");
      }

      storiesGrid.querySelectorAll("[data-video-idx]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          openVideoStory(parseInt(btn.getAttribute("data-video-idx"), 10));
        });
      });

      storiesGrid.querySelectorAll("[data-video-card]").forEach((card) => {
        card.addEventListener("click", () => {
          openVideoStory(parseInt(card.getAttribute("data-video-card"), 10));
        });
      });

      if (videoClose) videoClose.addEventListener("click", closeVideoModal);
      if (videoModal) {
        videoModal.addEventListener("click", (e) => {
          if (e.target === videoModal) closeVideoModal();
        });
      }
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && videoModal && !videoModal.hidden) closeVideoModal();
      });
    }

    $("#faqList").innerHTML = FAQS.map(
      (item, idx) => `
      <div class="faq-item ${idx === 0 ? "open" : ""}">
        <button type="button" class="faq-btn" aria-expanded="${idx === 0}">
          <span>${item.q}</span>
          <span class="faq-icon" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 5v14M5 12h14"/>
            </svg>
          </span>
        </button>
        <div class="faq-answer" style="${idx === 0 ? "max-height: 300px;" : ""}">
          <div class="faq-answer-inner">${item.a}</div>
        </div>
      </div>`
    ).join("");

    $$(".faq-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const parent = btn.closest(".faq-item");
        const answer = parent.querySelector(".faq-answer");
        const isOpen = parent.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(isOpen));
        answer.style.maxHeight = isOpen ? answer.scrollHeight + "px" : "0px";
      });
    });

    $("#contactList").innerHTML = `
      <li>
        <span class="contact-badge">☎</span>
        <div>
          <strong>Phone &amp; WhatsApp</strong><br />
          <a href="tel:${SITE_CONFIG.phoneHref}">${SITE_CONFIG.phoneDisplay}</a>
        </div>
      </li>
      <li>
        <span class="contact-badge">✉</span>
        <div>
          <strong>Email</strong><br />
          <a href="mailto:${SITE_CONFIG.email}">${SITE_CONFIG.email}</a>
        </div>
      </li>
      <li>
        <span class="contact-badge">⌂</span>
        <div>
          <strong>Bengaluru Office</strong><br />
          <span>${SITE_CONFIG.officeAddress}</span>
        </div>
      </li>
      <li>
        <span class="contact-badge">◷</span>
        <div>
          <strong>Working Hours</strong><br />
          <span>${SITE_CONFIG.officeHours}</span>
        </div>
      </li>
    `;
  }

  // 8. Forms & Explicit Multi-Widget Google reCAPTCHA v2 Manager
  const RECAPTCHA_SITEKEY = "6LdnME8uAAAAAPp6VDPNsKmdGUFdx2wVQJJkrMDe";
  const recaptchaWidgets = {}; // slotId -> widgetId

  function renderRecaptchaSlot(slotId, errorId) {
    const el = document.getElementById(slotId);
    if (!el || recaptchaWidgets[slotId] !== undefined) return;
    if (!window.grecaptcha || typeof window.grecaptcha.render !== "function") return;
    try {
      recaptchaWidgets[slotId] = window.grecaptcha.render(el, {
        sitekey: RECAPTCHA_SITEKEY,
        theme: document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light",
        callback: () => {
          const err = document.getElementById(errorId);
          if (err) err.textContent = "";
        },
        "expired-callback": () => {
          const err = document.getElementById(errorId);
          if (err) err.textContent = "Verification expired. Please check the box again.";
        },
      });
    } catch (_) {
      // Ignore if already rendered
    }
  }

  function renderAllRecaptchas() {
    renderRecaptchaSlot("heroRecaptchaSlot", "heroRecaptchaError");
    renderRecaptchaSlot("footerRecaptchaSlot", "footerRecaptchaError");
    renderRecaptchaSlot("popupTouchRecaptchaSlot", "popupTouchRecaptchaError");
    renderRecaptchaSlot("popupCallbackRecaptchaSlot", "popupCallbackRecaptchaError");
  }

  window.onRecaptchaApiLoad = () => {
    renderAllRecaptchas();
  };

  function verifyRecaptchaSlot(slotId, errorId) {
    const err = document.getElementById(errorId);
    const widgetId = recaptchaWidgets[slotId];
    if (window.grecaptcha && widgetId !== undefined && typeof window.grecaptcha.getResponse === "function") {
      const token = window.grecaptcha.getResponse(widgetId);
      if (!token) {
        if (err) err.textContent = "Please complete the reCAPTCHA verification.";
        return false;
      }
    }
    if (err) err.textContent = "";
    return true;
  }

  function resetRecaptchaSlot(slotId) {
    const widgetId = recaptchaWidgets[slotId];
    if (window.grecaptcha && widgetId !== undefined && typeof window.grecaptcha.reset === "function") {
      window.grecaptcha.reset(widgetId);
    }
  }

  function bindTouchForm(formId, slotId, errorId, onSuccess) {
    const form = document.getElementById(formId);
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!verifyRecaptchaSlot(slotId, errorId)) return;
      const fd = new FormData(e.target);
      const msg = `Hi Dream Doors Constructions, I'd like a free construction consultation (Christmas Offer — up to ₹4 Lakhs Off):\n• Name: ${fd.get("name")}\n• Phone: ${fd.get("phone")}\n• Email: ${fd.get("email") || "—"}\n• Plot Location: ${fd.get("location") || "Bengaluru"}\n• Plot Size: ${fd.get("plotSize") || "Not specified"}\n• Interested Package: ${fd.get("pkg")}`;
      window.open(buildWhatsAppUrl(msg), "_blank", "noopener");
      resetRecaptchaSlot(slotId);
      if (typeof onSuccess === "function") onSuccess();
    });
  }

  function bindCallbackForm(formId, slotId, errorId, onSuccess) {
    const form = document.getElementById(formId);
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!verifyRecaptchaSlot(slotId, errorId)) return;
      const fd = new FormData(e.target);
      const msg = `Hi Dream Doors Constructions, I'd like to request a callback:\n• Name: ${fd.get("name")}\n• Phone: ${fd.get("phone")}\n• Plot Location: ${fd.get("location") || "Bengaluru"}\n• Requirements: ${fd.get("message") || "Turnkey home construction"}`;
      window.open(buildWhatsAppUrl(msg), "_blank", "noopener");
      resetRecaptchaSlot(slotId);
      if (typeof onSuccess === "function") onSuccess();
    });
  }

  function initLeadPopup() {
    const modal = $("#leadPopupModal");
    const closeBtn = $("#leadPopupClose");
    const panelTouch = $("#popupPanelTouch");
    const panelCallback = $("#popupPanelCallback");
    if (!modal || !panelTouch || !panelCallback) return;

    let nextFormType = "touch"; // alternates: "touch" -> "callback" -> "touch"
    let timer = null;

    function schedulePopup(delayMs) {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        if (modal.hidden) openPopup();
      }, delayMs);
    }

    function openPopup() {
      const showTouch = nextFormType === "touch";
      panelTouch.hidden = !showTouch;
      panelCallback.hidden = showTouch;
      modal.setAttribute("aria-labelledby", showTouch ? "leadPopupTitle" : "leadPopupCallbackTitle");
      modal.hidden = false;
      document.body.classList.add("popup-open");
      // Ensure reCAPTCHA widget inside the visible popup panel is rendered
      renderRecaptchaSlot(
        showTouch ? "popupTouchRecaptchaSlot" : "popupCallbackRecaptchaSlot",
        showTouch ? "popupTouchRecaptchaError" : "popupCallbackRecaptchaError"
      );
      nextFormType = showTouch ? "callback" : "touch";
    }

    function closePopup() {
      if (modal.hidden) return;
      modal.hidden = true;
      document.body.classList.remove("popup-open");
      schedulePopup(30000); // re-show 30 seconds after closing
    }

    if (closeBtn) closeBtn.addEventListener("click", closePopup);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closePopup();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) closePopup();
    });

    bindTouchForm("popupTouchForm", "popupTouchRecaptchaSlot", "popupTouchRecaptchaError", closePopup);
    bindCallbackForm("popupCallbackForm", "popupCallbackRecaptchaSlot", "popupCallbackRecaptchaError", closePopup);

    // First show: 3 seconds after landing on the page
    schedulePopup(3000);
  }

  function initForms() {
    bindTouchForm("heroQuoteForm", "heroRecaptchaSlot", "heroRecaptchaError");
    bindCallbackForm("footerQuoteForm", "footerRecaptchaSlot", "footerRecaptchaError");
    initLeadPopup();
    renderAllRecaptchas();
  }

  // Hero Background Image Slider
  function initHeroSlider() {
    const slides = $$("#heroSlides .hero-slide");
    const dotsWrap = $("#heroSliderDots");
    if (!slides.length || !dotsWrap) return;

    let current = 0;
    let timer = null;

    dotsWrap.innerHTML = slides
      .map(
        (_, i) =>
          `<button type="button" class="hero-dot ${i === 0 ? "active" : ""}" data-slide-idx="${i}" aria-label="Show slide ${i + 1}"></button>`
      )
      .join("");

    const dots = $$(".hero-dot", dotsWrap);

    function goToSlide(idx) {
      slides[current].classList.remove("active");
      dots[current].classList.remove("active");
      current = (idx + slides.length) % slides.length;
      slides[current].classList.add("active");
      dots[current].classList.add("active");
    }

    function startTimer() {
      stopTimer();
      timer = setInterval(() => goToSlide(current + 1), 4500);
    }

    function stopTimer() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const idx = parseInt(dot.getAttribute("data-slide-idx"), 10);
        if (!Number.isNaN(idx)) {
          goToSlide(idx);
          startTimer();
        }
      });
    });

    startTimer();
  }

  // Dark / Light Theme Toggle (persists in localStorage)
  function initThemeToggle() {
    const btn = $("#themeToggleBtn");
    if (!btn) return;

    function syncButtonLabel() {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      btn.setAttribute("title", isDark ? "Switch to light mode" : "Switch to dark mode");
      btn.setAttribute("aria-pressed", String(isDark));
    }

    btn.addEventListener("click", () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      const next = isDark ? "light" : "dark";
      if (next === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
      } else {
        document.documentElement.removeAttribute("data-theme");
      }
      try {
        localStorage.setItem("ddc-theme", next);
      } catch (_) {}
      syncButtonLabel();
    });

    syncButtonLabel();
  }

  // Boot
  document.addEventListener("DOMContentLoaded", () => {
    initThemeToggle();
    initHeader();
    initHeroSlider();
    renderStatsAndUsps();
    initComparison();
    initCalculator();
    renderSupportingSections();
    initForms();
  });
})();
