/**
 * CoderaFleet main application script:
 * - Header dropdowns, mobile drawer, and sticky scroll state
 * - Interactive capabilities inline paragraph & anchored popover
 * - Interactive customer results switcher & SVG area chart
 * - Expandable News grid (3 / 6 cards) & News article modal
 * - Accessible FAQ accordion
 * - CTA copy-email button with clipboard fallback
 * - Accessible Demo & Subscribe modals with focus trap and client validation
 */
(() => {
  const CAPABILITIES = {
    tracking: { image: "assets/images/tooltip-tracking.png" },
    maintenance: { image: "assets/images/news-bigdata.png" },
    workflow: { image: "assets/images/news-sap.png" },
    compliance: { image: "assets/images/news-bigdata.png" },
    sustainability: { image: "assets/images/news-ev.png" },
    admin: { image: "assets/images/tooltip-tracking.png" },
  };

  const CASE_STUDIES = {
    xpo: {
      avatar: "assets/images/avatar-james.png",
      linePath:
        "M 12 44 L 132 44 C 258 44, 336 112, 470 130 C 562 142, 636 144, 708 144",
      areaPath:
        "M 12 44 L 132 44 C 258 44, 336 112, 470 130 C 562 142, 636 144, 708 144 L 708 180 L 12 180 Z",
      dotX: 132,
      dotY: 44,
      endLabelY: 133,
    },
    scan: {
      avatar: "assets/images/avatar-james.png",
      linePath:
        "M 12 44 L 106 44 C 235 44, 300 132, 448 149 C 542 159, 624 160, 708 160",
      areaPath:
        "M 12 44 L 106 44 C 235 44, 300 132, 448 149 C 542 159, 624 160, 708 160 L 708 180 L 12 180 Z",
      dotX: 106,
      dotY: 44,
      endLabelY: 149,
    },
    fedex: {
      avatar: "assets/images/avatar-james.png",
      linePath:
        "M 12 44 L 96 44 C 218 44, 290 144, 444 160 C 538 168, 620 169, 708 169",
      areaPath:
        "M 12 44 L 96 44 C 218 44, 290 144, 444 160 C 538 168, 620 169, 708 169 L 708 180 L 12 180 Z",
      dotX: 96,
      dotY: 44,
      endLabelY: 158,
    },
    amazon: {
      avatar: "assets/images/avatar-james.png",
      linePath:
        "M 12 44 L 118 44 C 228 44, 296 150, 442 168 C 538 175, 624 176, 708 176",
      areaPath:
        "M 12 44 L 118 44 C 228 44, 296 150, 442 168 C 538 175, 624 176, 708 176 L 708 180 L 12 180 Z",
      dotX: 118,
      dotY: 44,
      endLabelY: 165,
    },
    exxon: {
      avatar: "assets/images/avatar-james.png",
      linePath:
        "M 12 44 L 146 44 C 272 44, 356 104, 488 122 C 574 132, 642 134, 708 134",
      areaPath:
        "M 12 44 L 146 44 C 272 44, 356 104, 488 122 C 574 132, 642 134, 708 134 L 708 180 L 12 180 Z",
      dotX: 146,
      dotY: 44,
      endLabelY: 123,
    },
  };

  const NEWS_IMAGES = [
    "assets/images/news-sap.png",
    "assets/images/news-ev.png",
    "assets/images/news-bigdata.png",
    "assets/images/news-sap.png",
    "assets/images/news-ev.png",
    "assets/images/news-bigdata.png",
  ];

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const state = {
    activeCapability: null,
    activeCaseId: "scan",
    showAllNews: false,
    activeNewsIndex: null,
    lastFocusedEl: null,
    demoSubmitted: false,
    subscribeSubmitted: false,
    copyTimer: null,
  };

  function tr(key, fallback = "") {
    if (window.CoderaI18n && typeof window.CoderaI18n.t === "function") {
      const value = window.CoderaI18n.t(key, fallback);
      if (value !== key) return value;
    }
    return fallback || key;
  }

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  /* -----------------------------------------------------------------------
   * Header Dropdowns, Mobile Drawer & Sticky Scroll
   * ----------------------------------------------------------------------- */
  function closeAllDropdowns() {
    document.querySelectorAll("[data-dropdown-toggle]").forEach((btn) => {
      const name = btn.getAttribute("data-dropdown-toggle");
      const menu = document.getElementById(`dropdown-${name}`);
      btn.setAttribute("aria-expanded", "false");
      if (menu) {
        menu.hidden = true;
        menu.classList.remove("is-open");
      }
    });
  }

  function bindDropdowns() {
    const triggers = document.querySelectorAll("[data-dropdown-toggle]");
    triggers.forEach((btn) => {
      const name = btn.getAttribute("data-dropdown-toggle");
      const menu = document.getElementById(`dropdown-${name}`);
      if (!menu) return;

      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const willOpen = menu.hidden;
        closeAllDropdowns();
        if (willOpen) {
          menu.hidden = false;
          menu.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
        }
      });

      menu.querySelectorAll("a, button").forEach((item) => {
        item.addEventListener("click", closeAllDropdowns);
      });
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".nav-dropdown")) {
        closeAllDropdowns();
      }
    });
  }

  function closeMobileDrawer(restoreFocus = false) {
    const drawer = document.getElementById("mobile-drawer");
    const toggle = document.getElementById("nav-toggle");
    if (!drawer || !toggle) return;
    drawer.hidden = true;
    drawer.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("data-i18n-aria", "nav.menuOpen");
    toggle.setAttribute("aria-label", tr("nav.menuOpen", "Open navigation menu"));
    if (restoreFocus) toggle.focus();
  }

  function bindNavigationAndScroll() {
    const header = document.getElementById("site-header");
    const drawer = document.getElementById("mobile-drawer");
    const toggle = document.getElementById("nav-toggle");

    toggle?.addEventListener("click", () => {
      if (!drawer) return;
      const willOpen = drawer.hidden || !drawer.classList.contains("is-open");
      drawer.hidden = !willOpen;
      drawer.classList.toggle("is-open", willOpen);
      toggle.setAttribute("aria-expanded", String(willOpen));
      const ariaKey = willOpen ? "nav.menuClose" : "nav.menuOpen";
      toggle.setAttribute("data-i18n-aria", ariaKey);
      toggle.setAttribute(
        "aria-label",
        tr(
          ariaKey,
          willOpen ? "Close navigation menu" : "Open navigation menu",
        ),
      );
    });

    drawer?.querySelectorAll("a, [data-open-demo]").forEach((el) => {
      el.addEventListener("click", () => closeMobileDrawer(false));
    });

    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset;
      header?.classList.toggle("is-scrolled", y > 24);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Ensure anchor nav links always scroll accurately even if hash is unchanged
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", (e) => {
        const hash = link.getAttribute("href");
        if (!hash || hash === "#" || link.hasAttribute("data-open-demo")) return;
        const target = document.querySelector(hash);
        if (!target) return;
        e.preventDefault();
        closeAllDropdowns();
        const headerH = header ? header.offsetHeight : 68;
        const top =
          target.getBoundingClientRect().top + window.scrollY - headerH;
        window.scrollTo({ top: Math.max(0, Math.round(top)), behavior: "smooth" });
        history.replaceState(null, "", hash);
      });
    });
  }

  /* -----------------------------------------------------------------------
   * Interactive Capabilities & Anchored Popover
   * ----------------------------------------------------------------------- */
  function positionCapabilityPopover() {
    const popover = document.getElementById("capability-popover");
    const stage = popover?.closest(".capabilities-stage");
    const activeBtn = document.querySelector(
      `[data-capability="${state.activeCapability}"]`,
    );
    if (!popover || !stage || !activeBtn) return;

    if (window.matchMedia("(max-width: 768px)").matches) {
      popover.style.left = "";
      popover.style.top = "";
      return;
    }

    const stageRect = stage.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    const popoverWidth = popover.offsetWidth || 260;

    const rawLeft =
      btnRect.left - stageRect.left + btnRect.width / 2 - popoverWidth / 2;
    const maxLeft = Math.max(0, stage.clientWidth - popoverWidth);
    const clampedLeft = Math.min(Math.max(0, rawLeft), maxLeft);
    const top = btnRect.bottom - stageRect.top + 10;

    popover.style.left = `${Math.round(clampedLeft)}px`;
    popover.style.top = `${Math.round(top)}px`;
  }

  function renderCapabilityPopover() {
    const popover = document.getElementById("capability-popover");
    const capId =
      state.activeCapability && CAPABILITIES[state.activeCapability]
        ? state.activeCapability
        : null;

    document.querySelectorAll("[data-capability]").forEach((btn) => {
      const isActive = Boolean(capId) && btn.getAttribute("data-capability") === capId;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    if (!capId) {
      if (popover) {
        popover.classList.remove("is-visible");
        popover.setAttribute("aria-hidden", "true");
      }
      return;
    }

    const cap = CAPABILITIES[capId];
    const imgEl = document.getElementById("capability-popover-img");
    const descEl = document.getElementById("capability-popover-desc");

    const label = tr(`capabilities.items.${capId}.label`, capId);
    const desc = tr(
      `capabilities.items.${capId}.desc`,
      "Track your trucks, vans, cars, trailers and assets with GPS.",
    );

    if (imgEl) {
      imgEl.src = cap.image;
      imgEl.alt = label;
    }
    if (descEl) {
      descEl.textContent = desc;
    }

    if (popover) {
      popover.classList.add("is-visible");
      popover.setAttribute("aria-hidden", "false");
    }

    positionCapabilityPopover();
  }

  function bindCapabilities() {
    const triggers = document.querySelectorAll("[data-capability]");
    const popover = document.getElementById("capability-popover");
    const stage = popover?.closest(".capabilities-stage");
    let hideTimer = null;

    const cancelHide = () => {
      if (hideTimer) {
        clearTimeout(hideTimer);
        hideTimer = null;
      }
    };

    const closeCapability = () => {
      cancelHide();
      if (state.activeCapability !== null) {
        state.activeCapability = null;
        renderCapabilityPopover();
      }
    };

    const scheduleHide = () => {
      cancelHide();
      hideTimer = setTimeout(closeCapability, 180);
    };

    const showCapability = (capId) => {
      if (!capId || !CAPABILITIES[capId]) return;
      cancelHide();
      state.activeCapability = capId;
      renderCapabilityPopover();
    };

    triggers.forEach((btn) => {
      const capId = btn.getAttribute("data-capability");
      btn.addEventListener("mouseenter", () => showCapability(capId));
      btn.addEventListener("mouseleave", scheduleHide);
      btn.addEventListener("focus", () => showCapability(capId));
      btn.addEventListener("blur", (e) => {
        if (stage && e.relatedTarget && stage.contains(e.relatedTarget)) return;
        scheduleHide();
      });
      btn.addEventListener("click", () => {
        if (
          window.matchMedia("(hover: none)").matches &&
          state.activeCapability === capId
        ) {
          closeCapability();
        } else {
          showCapability(capId);
        }
      });
    });

    popover?.addEventListener("mouseenter", cancelHide);
    popover?.addEventListener("mouseleave", scheduleHide);
    popover?.addEventListener("focusout", (e) => {
      if (stage && e.relatedTarget && stage.contains(e.relatedTarget)) return;
      scheduleHide();
    });

    document.addEventListener("click", (e) => {
      if (stage && !stage.contains(e.target)) {
        closeCapability();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && state.activeCapability !== null) {
        closeCapability();
      }
    });

    document
      .getElementById("capability-popover-more")
      ?.addEventListener("click", (e) => {
        const chosen = state.activeCapability || "tracking";
        closeCapability();
        openDemoModal(chosen, e.currentTarget);
      });

    let resizeRaf = null;
    window.addEventListener("resize", () => {
      if (!state.activeCapability) return;
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(positionCapabilityPopover);
    });
    document.fonts?.ready?.then(() => {
      if (state.activeCapability) positionCapabilityPopover();
    });
  }

  /* -----------------------------------------------------------------------
   * Results Case Studies & SVG Area Chart
   * ----------------------------------------------------------------------- */
  function animateCaseChart() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const pathEl = document.getElementById("case-chart-path");
    const quoteEl = document.querySelector(".results-quote");
    const authorWrap = document.querySelector(".results-author");

    if (pathEl && typeof pathEl.getTotalLength === "function") {
      const len = pathEl.getTotalLength();
      pathEl.style.transition = "none";
      pathEl.style.strokeDasharray = `${len}`;
      pathEl.style.strokeDashoffset = `${len}`;
      pathEl.getBoundingClientRect();
      pathEl.style.transition =
        "stroke-dashoffset 0.85s cubic-bezier(0.22, 1, 0.36, 1)";
      pathEl.style.strokeDashoffset = "0";
    }

    [quoteEl, authorWrap].forEach((el) => {
      if (!el) return;
      el.classList.remove("is-swapping");
      void el.offsetWidth;
      el.classList.add("is-swapping");
    });
  }

  function renderCaseStudy(shouldAnimate = false) {
    const id = CASE_STUDIES[state.activeCaseId] ? state.activeCaseId : "scan";
    const meta = CASE_STUDIES[id];
    const base = `results.cases.${id}`;

    document.querySelectorAll("[data-case-id]").forEach((btn) => {
      const isActive = btn.getAttribute("data-case-id") === id;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    const quoteBefore = document.getElementById("case-quote-before");
    const quoteBrand = document.getElementById("case-quote-brand");
    const quoteMiddle = document.getElementById("case-quote-middle");
    const quoteHighlight = document.getElementById("case-quote-highlight");
    const avatarEl = document.getElementById("case-avatar");
    const authorEl = document.getElementById("case-author");
    const roleEl = document.getElementById("case-role");
    const pathEl = document.getElementById("case-chart-path");
    const areaEl = document.getElementById("case-chart-area");
    const dotEl = document.getElementById("case-chart-dot");
    const endLabelEl = document.getElementById("case-chart-end-label");

    const author = tr(`${base}.author`, "James Anderson");

    if (quoteBefore) quoteBefore.textContent = tr(`${base}.quoteBefore`, "");
    if (quoteBrand) quoteBrand.textContent = tr(`${base}.brand`, "Codera");
    if (quoteMiddle) quoteMiddle.textContent = tr(`${base}.quoteMiddle`, "");
    if (quoteHighlight) {
      quoteHighlight.textContent = tr(`${base}.highlight`, "reduced costs by 27%.");
    }
    if (avatarEl) {
      avatarEl.src = meta.avatar;
      avatarEl.alt = author;
    }
    if (authorEl) authorEl.textContent = author;
    if (roleEl) roleEl.textContent = tr(`${base}.role`, "");
    if (pathEl) pathEl.setAttribute("d", meta.linePath);
    if (areaEl) areaEl.setAttribute("d", meta.areaPath);
    if (dotEl) {
      dotEl.setAttribute("transform", `translate(${meta.dotX}, ${meta.dotY})`);
    }
    if (endLabelEl) {
      endLabelEl.setAttribute("y", String(meta.endLabelY));
      endLabelEl.textContent = tr(`${base}.endLabel`, "73%");
    }

    if (shouldAnimate) {
      animateCaseChart();
    }
  }

  function bindCaseStudies() {
    document.querySelectorAll("[data-case-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-case-id");
        if (!id || !CASE_STUDIES[id]) return;
        state.activeCaseId = id;
        renderCaseStudy(true);
      });
    });
  }

  /* -----------------------------------------------------------------------
   * News Grid & Article Preview Modal
   * ----------------------------------------------------------------------- */
  function renderNewsGrid() {
    const grid = document.getElementById("news-grid");
    const toggleBtn = document.getElementById("news-show-all");
    if (!grid) return;

    const visibleCount = state.showAllNews ? NEWS_IMAGES.length : 3;
    grid.innerHTML = "";

    for (let i = 0; i < visibleCount; i += 1) {
      const base = `news.items.${i}`;
      const title = tr(`${base}.title`, "");
      const excerpt = tr(`${base}.excerpt`, "");
      const date = tr(`${base}.date`, "");

      const card = createEl("article", "news-card");
      card.setAttribute("data-news-id", String(i));
      card.setAttribute("tabindex", "0");
      card.setAttribute("role", "button");

      const media = createEl("div", "news-card-media");
      const img = document.createElement("img");
      img.src = NEWS_IMAGES[i];
      img.alt = title;
      img.width = 360;
      img.height = 220;
      img.loading = "lazy";
      img.decoding = "async";
      media.appendChild(img);

      const body = createEl("div", "news-card-body");
      body.append(
        createEl("h3", "news-card-title", title),
        createEl("p", "news-card-excerpt", excerpt),
        createEl("time", "news-card-date", date),
      );

      card.append(media, body);
      card.addEventListener("click", () => openNewsModal(i, card));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openNewsModal(i, card);
        }
      });

      grid.appendChild(card);
    }

    if (toggleBtn) {
      const key = state.showAllNews ? "news.showLess" : "news.showAll";
      toggleBtn.setAttribute("data-i18n", key);
      toggleBtn.setAttribute("aria-expanded", String(state.showAllNews));
      toggleBtn.textContent = tr(
        key,
        state.showAllNews ? "Show Less" : "Show All",
      );
    }
  }

  function renderNewsModal(index) {
    if (index === null || index < 0 || index >= NEWS_IMAGES.length) return;
    const base = `news.items.${index}`;
    const title = tr(`${base}.title`, "");
    const date = tr(`${base}.date`, "");
    const bodyText = tr(`${base}.body`, tr(`${base}.excerpt`, ""));

    const imgEl = document.getElementById("news-modal-img");
    const dateEl = document.getElementById("news-modal-date");
    const titleEl = document.getElementById("news-modal-title");
    const bodyEl = document.getElementById("news-modal-body");

    if (imgEl) {
      imgEl.src = NEWS_IMAGES[index];
      imgEl.alt = title;
    }
    if (dateEl) dateEl.textContent = date;
    if (titleEl) titleEl.textContent = title;
    if (bodyEl) {
      bodyEl.innerHTML = "";
      bodyEl.appendChild(createEl("p", "", bodyText));
    }
  }

  function bindNews() {
    document.getElementById("news-show-all")?.addEventListener("click", () => {
      state.showAllNews = !state.showAllNews;
      renderNewsGrid();
    });
  }

  /* -----------------------------------------------------------------------
   * FAQ Accordion
   * ----------------------------------------------------------------------- */
  function bindFaq() {
    const triggers = document.querySelectorAll(
      ".faq-trigger, [data-faq-trigger]",
    );
    triggers.forEach((btn) => {
      const panelId = btn.getAttribute("aria-controls");
      const panel = panelId
        ? document.getElementById(panelId)
        : btn.closest(".faq-item")?.querySelector(".faq-panel");
      const item = btn.closest(".faq-item");

      if (item) {
        item.classList.toggle(
          "is-open",
          btn.getAttribute("aria-expanded") === "true",
        );
      }

      btn.addEventListener("click", () => {
        const isExpanded = btn.getAttribute("aria-expanded") === "true";
        const willExpand = !isExpanded;
        btn.setAttribute("aria-expanded", String(willExpand));
        if (panel) panel.hidden = !willExpand;
        if (item) item.classList.toggle("is-open", willExpand);
      });
    });
  }

  /* -----------------------------------------------------------------------
   * Copy Email CTA
   * ----------------------------------------------------------------------- */
  async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  }

  function bindCopyEmail() {
    const btn = document.getElementById("copy-email-btn");
    if (!btn) return;

    btn.addEventListener("click", async () => {
      const email = btn.getAttribute("data-email") || "info@codera-fleet.com";
      try {
        await copyToClipboard(email);
      } catch {
        // Still show feedback cleanly if clipboard API is blocked
      }

      btn.textContent = tr("cta.copied", "Email copied!");
      btn.classList.add("is-copied");

      if (state.copyTimer) clearTimeout(state.copyTimer);
      state.copyTimer = window.setTimeout(() => {
        btn.textContent = email;
        btn.classList.remove("is-copied");
        state.copyTimer = null;
      }, 2200);
    });
  }

  /* -----------------------------------------------------------------------
   * Modals, Focus Trap & Form Validation
   * ----------------------------------------------------------------------- */
  function getOpenModal() {
    const ids = ["demo-modal", "subscribe-modal", "news-modal"];
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el && !el.hidden) return el;
    }
    return null;
  }

  function trapFocus(e, modal) {
    if (e.key !== "Tab" || modal.hidden) return;
    const focusables = modal.querySelectorAll(
      'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (!modal.contains(document.activeElement)) {
      e.preventDefault();
      first.focus();
      return;
    }

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function captureTriggerFocus(triggerEl) {
    const drawer = document.getElementById("mobile-drawer");
    const candidate = triggerEl || document.activeElement;
    state.lastFocusedEl =
      drawer && candidate && drawer.contains(candidate)
        ? document.getElementById("nav-toggle")
        : candidate;
  }

  function setFieldError(input, errId, msg) {
    const errEl = document.getElementById(errId);
    input.classList.toggle("is-invalid", Boolean(msg));
    input.setAttribute("aria-invalid", String(Boolean(msg)));
    if (errEl) errEl.textContent = msg || "";
  }

  function resetDemoFormState() {
    const statusEl = document.getElementById("demo-status");
    if (statusEl) {
      statusEl.textContent = "";
      statusEl.classList.remove("is-success", "is-error");
    }
    state.demoSubmitted = false;

    [
      ["demo-name", "error-demo-name"],
      ["demo-email", "error-demo-email"],
      ["demo-company", "error-demo-company"],
    ].forEach(([fieldId, errId]) => {
      const field = document.getElementById(fieldId);
      if (field) setFieldError(field, errId, "");
    });
  }

  function resetSubscribeFormState() {
    const statusEl = document.getElementById("subscribe-status");
    if (statusEl) {
      statusEl.textContent = "";
      statusEl.classList.remove("is-success", "is-error");
    }
    state.subscribeSubmitted = false;

    const field = document.getElementById("subscribe-email");
    if (field) setFieldError(field, "error-subscribe-email", "");
  }

  function closeAllModals() {
    const ids = ["demo-modal", "subscribe-modal", "news-modal"];
    let closed = false;

    ids.forEach((id) => {
      const modal = document.getElementById(id);
      if (modal && !modal.hidden) {
        modal.hidden = true;
        closed = true;
      }
    });

    if (closed) {
      document.body.classList.remove("modal-open");
      state.activeNewsIndex = null;
      const target = state.lastFocusedEl;
      if (target && document.contains(target) && typeof target.focus === "function") {
        target.focus();
      }
    }
  }

  function openDemoModal(preselectTopic, triggerEl) {
    const modal = document.getElementById("demo-modal");
    if (!modal) return;
    closeAllDropdowns();
    closeAllModals();
    captureTriggerFocus(triggerEl);
    resetDemoFormState();

    const topicSelect = document.getElementById("demo-topic");
    if (topicSelect && preselectTopic && CAPABILITIES[preselectTopic]) {
      topicSelect.value = preselectTopic;
    }

    modal.hidden = false;
    document.body.classList.add("modal-open");
    document.getElementById("demo-name")?.focus();
  }

  function openSubscribeModal(triggerEl) {
    const modal = document.getElementById("subscribe-modal");
    if (!modal) return;
    closeAllDropdowns();
    closeAllModals();
    captureTriggerFocus(triggerEl);
    resetSubscribeFormState();

    modal.hidden = false;
    document.body.classList.add("modal-open");
    document.getElementById("subscribe-email")?.focus();
  }

  function openNewsModal(index, triggerEl) {
    const modal = document.getElementById("news-modal");
    if (!modal) return;
    closeAllDropdowns();
    closeAllModals();
    captureTriggerFocus(triggerEl);
    state.activeNewsIndex = index;
    renderNewsModal(index);

    modal.hidden = false;
    document.body.classList.add("modal-open");
    document.getElementById("news-close-btn")?.focus();
  }

  function bindModals() {
    const modals = ["demo-modal", "subscribe-modal", "news-modal"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    ["demo-close-btn", "subscribe-close-btn", "news-close-btn"].forEach((id) => {
      document.getElementById(id)?.addEventListener("click", closeAllModals);
    });

    modals.forEach((modal) => {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeAllModals();
      });
    });

    document.querySelectorAll("[data-open-demo]").forEach((trigger) => {
      trigger.addEventListener("click", (e) => {
        if (trigger.tagName === "A") e.preventDefault();
        openDemoModal(trigger.getAttribute("data-demo-topic"), trigger);
      });
    });

    document.querySelectorAll("[data-open-subscribe]").forEach((trigger) => {
      trigger.addEventListener("click", (e) => {
        if (trigger.tagName === "A") e.preventDefault();
        openSubscribeModal(trigger);
      });
    });

    document.addEventListener("keydown", (e) => {
      const openModal = getOpenModal();
      if (openModal) {
        trapFocus(e, openModal);
      }

      if (e.key === "Escape") {
        if (openModal) {
          closeAllModals();
          return;
        }
        closeAllDropdowns();
        const drawer = document.getElementById("mobile-drawer");
        if (drawer && !drawer.hidden) {
          closeMobileDrawer(true);
        }
      }
    });
  }

  function bindDemoForm() {
    const form = document.getElementById("demo-form");
    const statusEl = document.getElementById("demo-status");
    const nameInput = document.getElementById("demo-name");
    const emailInput = document.getElementById("demo-email");
    const companyInput = document.getElementById("demo-company");
    if (!form || !statusEl || !nameInput || !emailInput || !companyInput) {
      return;
    }

    const validate = (focusFirst = false) => {
      let firstInvalid = null;

      if (!nameInput.value.trim()) {
        setFieldError(
          nameInput,
          "error-demo-name",
          tr("modals.demo.validation.nameRequired", "Please enter your full name."),
        );
        firstInvalid = firstInvalid || nameInput;
      } else {
        setFieldError(nameInput, "error-demo-name", "");
      }

      if (!EMAIL_REGEX.test(emailInput.value.trim())) {
        setFieldError(
          emailInput,
          "error-demo-email",
          tr(
            "modals.demo.validation.emailInvalid",
            "Please enter a valid work email address.",
          ),
        );
        firstInvalid = firstInvalid || emailInput;
      } else {
        setFieldError(emailInput, "error-demo-email", "");
      }

      if (!companyInput.value.trim()) {
        setFieldError(
          companyInput,
          "error-demo-company",
          tr(
            "modals.demo.validation.companyRequired",
            "Please enter your company name.",
          ),
        );
        firstInvalid = firstInvalid || companyInput;
      } else {
        setFieldError(companyInput, "error-demo-company", "");
      }

      if (focusFirst && firstInvalid) firstInvalid.focus();
      return !firstInvalid;
    };

    [
      [nameInput, "error-demo-name"],
      [emailInput, "error-demo-email"],
      [companyInput, "error-demo-company"],
    ].forEach(([field, errId]) => {
      field.addEventListener("input", () => {
        if (field.classList.contains("is-invalid")) {
          setFieldError(field, errId, "");
        }
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      state.demoSubmitted = false;
      statusEl.textContent = "";
      statusEl.classList.remove("is-success", "is-error");
      if (!validate(true)) return;

      state.demoSubmitted = true;
      statusEl.classList.add("is-success");
      statusEl.textContent = tr(
        "modals.demo.successMessage",
        "Thank you! Your demo request has been recorded in this preview session.",
      );
      form.reset();
    });

    window.addEventListener("codera:langchange", () => {
      if (state.demoSubmitted && statusEl.textContent) {
        statusEl.textContent = tr(
          "modals.demo.successMessage",
          "Thank you! Your demo request has been recorded in this preview session.",
        );
      }
      if (
        nameInput.classList.contains("is-invalid") ||
        emailInput.classList.contains("is-invalid") ||
        companyInput.classList.contains("is-invalid")
      ) {
        validate(false);
      }
    });
  }

  function bindSubscribeForm() {
    const form = document.getElementById("subscribe-form");
    const statusEl = document.getElementById("subscribe-status");
    const emailInput = document.getElementById("subscribe-email");
    if (!form || !statusEl || !emailInput) return;

    const validate = (focusFirst = false) => {
      if (!EMAIL_REGEX.test(emailInput.value.trim())) {
        setFieldError(
          emailInput,
          "error-subscribe-email",
          tr(
            "modals.subscribe.validation.emailInvalid",
            "Please enter a valid email address.",
          ),
        );
        if (focusFirst) emailInput.focus();
        return false;
      }
      setFieldError(emailInput, "error-subscribe-email", "");
      return true;
    };

    emailInput.addEventListener("input", () => {
      if (emailInput.classList.contains("is-invalid")) {
        setFieldError(emailInput, "error-subscribe-email", "");
      }
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      state.subscribeSubmitted = false;
      statusEl.textContent = "";
      statusEl.classList.remove("is-success", "is-error");
      if (!validate(true)) return;

      state.subscribeSubmitted = true;
      statusEl.classList.add("is-success");
      statusEl.textContent = tr(
        "modals.subscribe.successMessage",
        "You're subscribed! Watch your inbox for our next fleet update.",
      );
      form.reset();
    });

    window.addEventListener("codera:langchange", () => {
      if (state.subscribeSubmitted && statusEl.textContent) {
        statusEl.textContent = tr(
          "modals.subscribe.successMessage",
          "You're subscribed! Watch your inbox for our next fleet update.",
        );
      }
      if (emailInput.classList.contains("is-invalid")) {
        validate(false);
      }
    });
  }

  /* -----------------------------------------------------------------------
   * Scroll Reveal, Stat Count-Up & Chart Entrance Animations
   * ----------------------------------------------------------------------- */
  function animateStatValue(el) {
    const raw = (el.textContent || "").trim();
    const match = raw.match(/^(\d+)(.*)$/);
    if (!match) return;
    const target = Number(match[1]);
    const suffix = match[2] || "";
    const duration = 760;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = `${target}${suffix}`;
      }
    };
    requestAnimationFrame(step);
  }

  function bindAnimations() {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    document.documentElement.classList.add("has-reveal");

    const groups = [
      { selector: ".section-header", stagger: 0 },
      { selector: ".benefit-card", stagger: 90 },
      { selector: ".capabilities-copy", stagger: 0 },
      { selector: ".results-card", stagger: 0 },
      { selector: ".case-switcher", stagger: 80 },
      { selector: ".compat-title", stagger: 0 },
      { selector: ".compat-item", stagger: 75 },
      { selector: ".compat-media", stagger: 120 },
      { selector: ".news-card", stagger: 90 },
      { selector: ".news-actions", stagger: 80 },
      { selector: ".faq-title, .faq-helper", stagger: 70 },
      { selector: ".faq-item", stagger: 45 },
      { selector: ".cta-banner", stagger: 0 },
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          el.classList.add("is-revealed");

          if (el.classList.contains("benefit-card")) {
            const statEl = el.querySelector(".benefit-stat");
            if (statEl && !statEl.dataset.counted) {
              statEl.dataset.counted = "1";
              animateStatValue(statEl);
            }
          }

          if (el.classList.contains("results-card") && !el.dataset.drawn) {
            el.dataset.drawn = "1";
            animateCaseChart();
          }

          observer.unobserve(el);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
    );

    groups.forEach(({ selector, stagger }) => {
      document.querySelectorAll(selector).forEach((el, idx) => {
        el.setAttribute("data-reveal", "");
        if (stagger > 0) {
          el.style.setProperty("--reveal-delay", `${Math.min(idx * stagger, 360)}ms`);
        }
        observer.observe(el);
      });
    });
  }

  async function bootstrap() {
    bindDropdowns();
    bindNavigationAndScroll();
    bindCapabilities();
    bindCaseStudies();
    bindNews();
    bindFaq();
    bindCopyEmail();
    bindModals();
    bindDemoForm();
    bindSubscribeForm();

    window.addEventListener("codera:langchange", () => {
      renderCapabilityPopover();
      renderCaseStudy();
      renderNewsGrid();
      if (state.activeNewsIndex !== null) {
        renderNewsModal(state.activeNewsIndex);
      }
    });

    if (window.CoderaTheme) {
      window.CoderaTheme.init();
    }

    if (window.CoderaI18n) {
      await window.CoderaI18n.init();
    } else {
      renderCapabilityPopover();
      renderCaseStudy();
      renderNewsGrid();
    }

    bindAnimations();
  }

  document.addEventListener("DOMContentLoaded", bootstrap);
})();
