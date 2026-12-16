/**
 * Renders Sir John's Bungalow (Reopening Soon Mode) from window.BUNGALOW_CONTENT
 * and powers the WhatsApp Reopening Interest List (no prices / no date calculator).
 */
(function () {
  "use strict";

  const C = window.BUNGALOW_CONTENT;
  if (!C) return;

  const ICONS = {
    mountain:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 19l6-11 4.5 7 3-4.5L21 19H3z"/><path d="M7.5 11.5L9.5 13l2-1.5"/></svg>',
    bird:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M16 7h.01"/><path d="M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20"/><path d="M20 7l2 .5-2 .5"/><path d="M10 18v3"/><path d="M14 17.75V21"/></svg>',
    tea:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 0 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z"/><path d="M6 2v3"/><path d="M10 2v3"/><path d="M14 2v3"/></svg>',
    room:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7v11"/><path d="M21 18v-5a3 3 0 0 0-3-3H3"/><path d="M3 14h18"/><circle cx="7.5" cy="8.5" r="1.5"/></svg>',
  };

  const $ = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  // ---- 1. Meta & JSON-LD ----
  function renderMeta() {
    document.title = C.meta.title;
    const setAttr = (id, attr, val) => {
      const el = $(id);
      if (el && val) el.setAttribute(attr, val);
    };
    setAttr("meta-description", "content", C.meta.description);
    setAttr("canonical-link", "href", C.meta.canonicalUrl);
    setAttr("og-title", "content", C.meta.title);
    setAttr("og-description", "content", C.meta.description);
    setAttr("og-image", "content", C.hero.image);

    const schema = {
      "@context": "https://schema.org",
      "@type": "LodgingBusiness",
      name: C.brand.name,
      description: C.meta.description,
      url: C.meta.canonicalUrl,
      telephone: C.contact.phoneDisplay,
      sameAs: [C.brand.facebookUrl],
      address: {
        "@type": "PostalAddress",
        streetAddress: C.brand.address,
        addressLocality: "Riverston, Illukkumbura",
        postalCode: "21406",
        addressCountry: "LK",
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: C.reviews.rating,
        bestRating: "5.0",
        reviewCount: C.reviews.count,
      },
    };
    const ld = $("schema-ld");
    if (ld) ld.textContent = JSON.stringify(schema);
  }

  // ---- 2. Render Page Content ----
  function renderPage() {
    $("brand-monogram").textContent = C.brand.monogram;
    $("brand-name").textContent = C.brand.name;
    $("brand-loc").textContent = C.brand.locationShort;
    $("header-status-pill").textContent = C.brand.statusBanner;

    const navHtml = C.navigation
      .map((item) => `<li><a href="${esc(item.href)}">${esc(item.label)}</a></li>`)
      .join("");
    $("nav-list").innerHTML = navHtml;
    $("footer-nav").innerHTML =
      navHtml + '<li><a href="#reopening-list">Reopening list</a></li>';

    const generalWaUrl = `https://wa.me/${C.contact.whatsappNumber}?text=${encodeURIComponent(
      C.contact.generalWhatsappMessage
    )}`;
    $("nav-mobile-wa").href = generalWaUrl;

    // Hero
    const heroImg = $("hero-img");
    heroImg.src = C.hero.image;
    heroImg.alt = C.hero.imageAlt;
    $("hero-status-pill").querySelector("span:last-child").textContent = C.brand.statusBanner;
    $("hero-google-text").textContent = C.reviews.badgeText;
    $("hero-eyebrow").textContent = C.hero.eyebrow;
    $("hero-headline").innerHTML = C.hero.headline;
    $("hero-sub").textContent = C.hero.subtitle;
    $("hero-primary-cta").querySelector("span").textContent = C.hero.primaryCta;
    const secCta = $("hero-secondary-cta");
    secCta.textContent = C.hero.secondaryCta;
    secCta.href = generalWaUrl;

    // Intro & Reopening Notice
    $("intro-eyebrow").textContent = C.intro.eyebrow;
    $("intro-heading").textContent = C.intro.heading;
    $("intro-text").textContent = C.intro.text;
    $("intro-address").textContent = C.brand.address;

    $("notice-tag").textContent = C.reopeningNotice.tag;
    $("notice-heading").textContent = C.reopeningNotice.heading;
    $("notice-text").textContent = C.reopeningNotice.text;
    $("notice-cta").textContent = C.reopeningNotice.buttonText;
    $("notice-maps-btn").href = C.brand.googleMapsUrl;

    // Highlights (4 cards)
    $("highlights-eyebrow").textContent = C.highlights.eyebrow;
    $("highlights-heading").textContent = C.highlights.heading;
    $("highlights-list").innerHTML = C.highlights.items
      .map(
        (h) => `
        <li class="highlight-card reveal">
          <div class="highlight-card__icon" aria-hidden="true">${ICONS[h.icon] || ICONS.mountain}</div>
          <h3>${esc(h.title)}</h3>
          <p>${esc(h.desc)}</p>
        </li>`
      )
      .join("");

    // Rooms
    $("rooms-eyebrow").textContent = C.rooms.eyebrow;
    $("rooms-heading").textContent = C.rooms.heading;
    const roomImg = $("room-img");
    roomImg.src = C.rooms.image;
    roomImg.alt = C.rooms.imageAlt;
    $("room-badge").textContent = C.rooms.badge;
    $("room-kicker").textContent = C.rooms.kicker;
    $("room-title").textContent = C.rooms.title;
    $("room-specs").innerHTML = C.rooms.specs.map((s) => `<li>${esc(s)}</li>`).join("");
    $("room-desc").textContent = C.rooms.desc;
    $("room-rate-note").textContent = C.rooms.rateNote;

    // Gallery (6 plates)
    $("gallery-eyebrow").textContent = C.gallery.eyebrow;
    $("gallery-heading").textContent = C.gallery.heading;
    $("gallery-list").innerHTML = C.gallery.items
      .map(
        (g) => `
        <figure class="gallery-card reveal">
          <div class="gallery-card__frame">
            <img src="${esc(g.image)}" alt="${esc(g.alt)}" loading="lazy" decoding="async">
          </div>
          <figcaption>${esc(g.caption)}</figcaption>
        </figure>`
      )
      .join("");

    // Reviews summary (no fake quotes)
    $("reviews-eyebrow").textContent = C.reviews.eyebrow;
    $("reviews-heading").textContent = C.reviews.heading;
    $("reviews-score").textContent = C.reviews.rating;
    $("reviews-footer-line").textContent = C.reviews.footerLine;
    $("reviews-maps-link").href = C.brand.googleMapsUrl;
    $("reviews-list").innerHTML = C.reviews.themes
      .map(
        (t) => `
        <li class="sentiment-card reveal">
          <span class="sentiment-card__num" aria-hidden="true">${esc(t.num)} / GOOGLE GUEST IMPRESSION</span>
          <p>${esc(t.text)}</p>
        </li>`
      )
      .join("");

    // Nearby Riverston sights
    $("nearby-eyebrow").textContent = C.nearby.eyebrow;
    $("nearby-heading").textContent = C.nearby.heading;
    $("nearby-lead").textContent = C.nearby.lead;
    const nearbyImg = $("nearby-img");
    nearbyImg.src = C.nearby.image;
    nearbyImg.alt = C.nearby.imageAlt;
    $("nearby-caption").textContent = C.nearby.caption;
    $("nearby-list").innerHTML = C.nearby.items
      .map(
        (n) => `
        <li class="reveal">
          <span class="journey-docket__num" aria-hidden="true">${esc(n.num)}</span>
          <div>
            <h3 class="journey-docket__title">${esc(n.title)}</h3>
            <p class="journey-docket__desc">${esc(n.desc)}</p>
          </div>
        </li>`
      )
      .join("");

    // WhatsApp Interest Form section copy
    $("interest-bg").src = C.interestForm.backgroundImage;
    $("interest-eyebrow").textContent = C.interestForm.eyebrow;
    $("interest-heading").textContent = C.interestForm.heading;
    $("interest-lead").textContent = C.interestForm.lead;
    $("interest-facts").innerHTML = `
      <div><dt>Location</dt><dd>${esc(C.brand.address)}</dd></div>
      <div><dt>Direct WhatsApp</dt><dd>${esc(C.contact.phoneDisplay)}</dd></div>
      <div><dt>Facebook</dt><dd><a href="${esc(C.brand.facebookUrl)}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;">${esc(C.brand.facebookDisplay)}</a></dd></div>
    `;

    // Footer
    $("footer-name").textContent = C.brand.name;
    $("footer-area").textContent = `${C.brand.name} · ${C.brand.area}`;
    $("footer-address").textContent = C.brand.address;
    $("footer-contact").innerHTML = `
      <li><a href="${esc(generalWaUrl)}" target="_blank" rel="noopener noreferrer">WhatsApp: ${esc(C.contact.phoneDisplay)}</a></li>
      <li><a href="${esc(C.brand.facebookUrl)}" target="_blank" rel="noopener noreferrer">Facebook: ${esc(C.brand.facebookDisplay)}</a></li>
      <li><a href="${esc(C.brand.googleMapsUrl)}" target="_blank" rel="noopener noreferrer">Find on Google Maps →</a></li>
    `;
    $("footer-copyright").textContent = `© ${new Date().getFullYear()} ${C.brand.name} · ${C.brand.area}`;
  }

  // ---- 3. WhatsApp Reopening Interest Form ----
  function initInterestForm() {
    const monthEl = $("int-month");
    const guestsEl = $("int-guests");
    const nameEl = $("int-name");
    const previewEl = $("int-preview-text");
    const errEl = $("interest-error");

    monthEl.innerHTML = C.interestForm.months
      .map((m) => `<option value="${esc(m)}">${esc(m)}</option>`)
      .join("");

    guestsEl.innerHTML = C.interestForm.guestCounts
      .map((g, i) => `<option value="${esc(g)}"${i === 1 ? " selected" : ""}>${esc(g)} ${g === "1" ? "guest" : "guests"}</option>`)
      .join("");

    function buildMessage(useFallbackName) {
      const rawName = (nameEl.value || "").trim();
      const nameVal = rawName || (useFallbackName ? "[Your name]" : "");
      const monthVal = monthEl.value;
      const guestsVal = guestsEl.value;
      const guestWord = guestsVal === "1" ? "guest" : "guests";
      const timingPhrase =
        monthVal === "As soon as you reopen"
          ? "as soon as you reopen"
          : `in ${monthVal}`;
      return `Hi ${C.brand.name}, I'd like to hear when you reopen. Name: ${nameVal}. Hoping to visit ${timingPhrase} with ${guestsVal} ${guestWord}.`;
    }

    function updatePreview() {
      previewEl.textContent = buildMessage(true);
      if ((nameEl.value || "").trim()) {
        errEl.hidden = true;
      }
    }

    nameEl.addEventListener("input", updatePreview);
    monthEl.addEventListener("change", updatePreview);
    guestsEl.addEventListener("change", updatePreview);
    updatePreview();

    $("interest-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const rawName = (nameEl.value || "").trim();
      if (!rawName) {
        errEl.textContent = "Please enter your name so the bungalow team knows who to message.";
        errEl.hidden = false;
        nameEl.focus();
        return;
      }
      errEl.hidden = true;
      const msg = buildMessage(false);
      const url = `https://wa.me/${C.contact.whatsappNumber}?text=${encodeURIComponent(msg)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });

    const copyBtn = $("int-copy");
    copyBtn.addEventListener("click", async () => {
      const msg = buildMessage(true);
      try {
        await navigator.clipboard.writeText(msg);
        copyBtn.textContent = "Message copied ✓";
        setTimeout(() => {
          copyBtn.textContent = "Copy message";
        }, 2400);
      } catch {
        window.prompt("Copy your WhatsApp message:", msg);
      }
    });
  }

  // ---- 4. Mobile Navigation Drawer ----
  function initMobileNav() {
    const toggle = $("nav-toggle");
    const nav = $("nav");
    if (!toggle || !nav) return;

    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    }

    toggle.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  renderMeta();
  renderPage();
  initInterestForm();
  initMobileNav();
})();
