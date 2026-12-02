/**
 * Renders the entire villa page from window.VILLA_CONTENT (js/content.js)
 * and powers the live USD/LKR currency switcher & Direct WhatsApp Booking Widget.
 */
(function () {
  "use strict";

  const C = window.VILLA_CONTENT;
  if (!C) return;

  let activeCurrency = (C.pricing && C.pricing.defaultCurrency) || "USD";

  // ---- Thin-stroke architectural SVG icon set for Amenities ----
  const ICONS = {
    pool: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M2 18c1.5-1 3.5-1 5 0s3.5 1 5 0 3.5-1 5 0 3.5 1 5 0"/><path d="M2 14c1.5-1 3.5-1 5 0s3.5 1 5 0 3.5-1 5 0 3.5 1 5 0"/><path d="M7 14V5a2 2 0 0 1 4 0"/><path d="M15 14V5a2 2 0 0 1 4 0"/><path d="M7 9h8"/></svg>',
    chef: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16h16"/><path d="M5 16a7 7 0 0 1 14 0"/><path d="M12 6V4"/><path d="M3 19h18"/></svg>',
    wifi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="19.5" r="1" fill="currentColor"/></svg>',
    transfer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17h14v-5l-2-5H7l-2 5v5z"/><circle cx="7.5" cy="17.5" r="1.5"/><circle cx="16.5" cy="17.5" r="1.5"/><path d="M5 12h14"/></svg>',
    wellness: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c-3 4-4.5 7-4.5 10a4.5 4.5 0 0 0 9 0C16.5 10 15 7 12 3z"/><path d="M5 14c-1.5 1.5-2 3.5-1 5 2 1 4.5.5 6-1"/><path d="M19 14c1.5 1.5 2 3.5 1 5-2 1-4.5.5-6-1"/></svg>',
    eco: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',
  };

  // ---- Helpers ----
  const $ = (id) => document.getElementById(id);
  const esc = (str) =>
    String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  function formatMoney(usd, lkrOverride) {
    if (activeCurrency === "LKR") {
      const rate = (C.pricing && C.pricing.usdToLkrRate) || 300;
      const val = lkrOverride != null ? lkrOverride : Math.round(usd * rate);
      return "LKR " + val.toLocaleString("en-US");
    }
    return "$" + Math.round(usd).toLocaleString("en-US");
  }

  function toISODate(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function addDays(base, days) {
    const d = new Date(base.getTime());
    d.setDate(d.getDate() + days);
    return d;
  }

  function formatHumanDate(iso) {
    if (!iso) return "";
    const [y, m, d] = iso.split("-").map(Number);
    const dt = new Date(y, m - 1, d);
    return dt.toLocaleDateString("en-GB", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  function diffNights(inIso, outIso) {
    if (!inIso || !outIso) return 0;
    const [y1, m1, d1] = inIso.split("-").map(Number);
    const [y2, m2, d2] = outIso.split("-").map(Number);
    const t1 = Date.UTC(y1, m1 - 1, d1);
    const t2 = Date.UTC(y2, m2 - 1, d2);
    return Math.round((t2 - t1) / 86400000);
  }

  function getLowestSuite() {
    return C.suites.reduce(
      (min, s) => (s.directRateUsd < min.directRateUsd ? s : min),
      C.suites[0]
    );
  }

  // ---- 1. Meta & JSON-LD Schema ----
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

    const lowest = getLowestSuite();
    const schema = {
      "@context": "https://schema.org",
      "@type": "LodgingBusiness",
      name: C.brand.name,
      description: C.meta.description,
      url: C.meta.canonicalUrl,
      telephone: C.contact.phoneDisplay,
      priceRange: `$${lowest.directRateUsd} - $${Math.max(...C.suites.map((s) => s.directRateUsd))}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: C.brand.address,
        addressCountry: "LK",
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: C.reviews.rating,
        bestRating: C.reviews.maxRating,
        reviewCount: C.reviews.count,
      },
    };
    const ld = $("schema-ld");
    if (ld) ld.textContent = JSON.stringify(schema);
  }

  // ---- 2. Static Editorial Sections ----
  function renderStatic() {
    $("brand-monogram").textContent = C.brand.monogram;
    $("brand-name").textContent = C.brand.name;
    $("brand-loc").textContent = C.brand.locationShort;

    // Navigation
    const navHtml = C.navigation
      .map((item) => `<li><a href="${esc(item.href)}">${esc(item.label)}</a></li>`)
      .join("");
    $("nav-list").innerHTML = navHtml;
    $("footer-nav").innerHTML = navHtml + '<li><a href="#book">Check Availability</a></li>';

    const phoneHref = "tel:" + C.contact.whatsappNumber;
    const navMobPhone = $("nav-mobile-phone");
    if (navMobPhone) {
      navMobPhone.href = phoneHref;
      navMobPhone.textContent = `Direct Host: ${C.contact.phoneDisplay}`;
    }

    // Hero
    const heroImg = $("hero-img");
    heroImg.src = C.hero.image;
    heroImg.alt = C.hero.imageAlt || C.brand.name;
    $("hero-google-text").textContent = C.reviews.badgeLabel;
    $("hero-coords").textContent = C.brand.coordinates;
    $("hero-headline").innerHTML = C.hero.headline; // intentional italic <em>
    $("hero-sub").textContent = C.hero.subheadline;
    $("hero-primary-cta").querySelector("span").textContent = C.hero.primaryCta;
    $("hero-secondary-cta").textContent = C.hero.secondaryCta;

    // Book Direct & Save 10%
    $("direct-eyebrow").textContent = C.directOffer.eyebrow;
    $("direct-heading").innerHTML = C.directOffer.heading;
    $("direct-lead").textContent = C.directOffer.lead;
    $("direct-perks").innerHTML = C.directOffer.perks
      .map(
        (p) => `
        <li>
          <span class="perk-list__check" aria-hidden="true">✓</span>
          <div>
            <strong>${esc(p.title)}</strong>
            <span>${esc(p.detail)}</span>
          </div>
        </li>`
      )
      .join("");

    $("compare-direct-points").innerHTML = C.directOffer.directComparisonPoints
      .map((pt) => `<li>${esc(pt)}</li>`)
      .join("");
    $("compare-ota-points").innerHTML = C.directOffer.otaComparisonPoints
      .map((pt) => `<li>${esc(pt)}</li>`)
      .join("");

    // Suites section header
    $("suites-eyebrow").textContent = C.suitesSection.eyebrow;
    $("suites-heading").textContent = C.suitesSection.heading;
    $("suites-lead").textContent = C.suitesSection.lead;

    // Sanctuary story
    $("story-eyebrow").textContent = C.sanctuary.eyebrow;
    $("story-heading").textContent = C.sanctuary.heading;
    $("story-paragraphs").innerHTML = C.sanctuary.paragraphs
      .map((p) => `<p>${esc(p)}</p>`)
      .join("");
    $("story-stats").innerHTML = C.sanctuary.stats
      .map((st) => `<div><dt>${esc(st.value)}</dt><dd>${esc(st.label)}</dd></div>`)
      .join("");
    const storyImg = $("story-img");
    storyImg.src = C.sanctuary.image;
    storyImg.alt = C.sanctuary.imageAlt;
    $("story-caption").textContent = C.sanctuary.imageCaption;

    // Amenities
    $("amenities-eyebrow").textContent = C.amenities.eyebrow;
    $("amenities-heading").textContent = C.amenities.heading;
    $("amenities-list").innerHTML = C.amenities.items
      .map(
        (a) => `
        <li class="amenity-item reveal">
          <div class="amenity-item__icon" aria-hidden="true">${ICONS[a.icon] || ICONS.eco}</div>
          <h4>${esc(a.title)}</h4>
          <p>${esc(a.desc)}</p>
        </li>`
      )
      .join("");

    // Experiences / Nearby Journeys
    $("exp-eyebrow").textContent = C.experiences.eyebrow;
    $("exp-heading").textContent = C.experiences.heading;
    $("exp-lead").textContent = C.experiences.lead;
    const expImg = $("exp-img");
    expImg.src = C.experiences.image;
    expImg.alt = C.experiences.imageAlt;
    $("exp-caption").textContent = C.experiences.imageCaption;
    $("exp-list").innerHTML = C.experiences.items
      .map(
        (ex) => `
        <li class="reveal">
          <span class="journey-docket__num" aria-hidden="true">${esc(ex.num)}</span>
          <div>
            <div class="journey-docket__top">
              <h3 class="journey-docket__title">${esc(ex.title)}</h3>
              <span class="journey-docket__time">${esc(ex.time)}</span>
            </div>
            <p class="journey-docket__desc">${esc(ex.desc)}</p>
          </div>
        </li>`
      )
      .join("");

    // Guest Journal (Google Reviews)
    $("reviews-eyebrow").textContent = C.reviews.eyebrow;
    $("reviews-heading").textContent = C.reviews.heading;
    $("reviews-score").textContent = C.reviews.rating;
    $("reviews-count-label").textContent = `${C.reviews.count} Verified Google Reviews`;
    $("reviews-maps-link").href = C.brand.googleMapsUrl;

    $("reviews-list").innerHTML = C.reviews.items
      .map(
        (rv) => `
        <article class="review-card reveal">
          <div>
            <div class="review-card__stars" aria-label="${rv.rating} out of 5 stars">${"★".repeat(rv.rating)}</div>
            <blockquote class="review-card__quote">“${esc(rv.quote)}”</blockquote>
          </div>
          <footer class="review-card__meta">
            <span class="review-card__author">${esc(rv.author)}</span>
            <span class="review-card__origin">${esc(rv.origin)} · ${esc(rv.suite)} · ${esc(rv.date)}</span>
          </footer>
        </article>`
      )
      .join("");

    // Booking section copy
    $("booking-img").src = C.booking.backgroundImage;
    $("booking-eyebrow").textContent = C.booking.eyebrow;
    $("booking-heading").textContent = C.booking.heading;
    $("booking-lead").textContent = C.booking.lead;
    $("booking-note").textContent = C.booking.note;
    $("concierge-facts").innerHTML = `
      <div><dt>Direct WhatsApp</dt><dd>${esc(C.contact.phoneDisplay)} (${esc(C.contact.responseNote)})</dd></div>
      <div><dt>Check-in / Check-out</dt><dd>${esc(C.contact.checkInTime)} · ${esc(C.contact.checkOutTime)}</dd></div>
      <div><dt>Direct Flexibility</dt><dd>${esc(C.contact.cancellationPolicy)}</dd></div>
    `;

    // Footer
    $("footer-name").textContent = C.brand.name;
    $("footer-tagline").textContent = C.brand.tagline;
    $("footer-address").textContent = C.brand.address;
    $("footer-contact").innerHTML = `
      <li><a href="https://wa.me/${esc(C.contact.whatsappNumber)}" target="_blank" rel="noopener noreferrer">WhatsApp: ${esc(C.contact.phoneDisplay)}</a></li>
      <li><a href="mailto:${esc(C.contact.email)}">${esc(C.contact.email)}</a></li>
      <li><a href="${esc(C.brand.googleMapsUrl)}" target="_blank" rel="noopener noreferrer">View on Google Maps →</a></li>
    `;
    const year = new Date().getFullYear();
    $("footer-copyright").textContent = `© ${year} ${C.brand.name}. All rights reserved.`;
  }

  // ---- 3. Suites Spreads & Currency-Dependent Prices ----
  function renderSuitesAndRates() {
    const lowest = getLowestSuite();
    $("compare-direct-rate").textContent = formatMoney(lowest.directRateUsd, lowest.directRateLkr);
    $("compare-ota-rate").textContent = formatMoney(lowest.otaRateUsd, lowest.otaRateLkr);
    $("mobile-bar-price").textContent = `From ${formatMoney(lowest.directRateUsd, lowest.directRateLkr)} / night`;

    $("suites-list").innerHTML = C.suites
      .map((s, idx) => {
        const revClass = idx % 2 === 1 ? " suite-spread--reverse" : "";
        const directStr = formatMoney(s.directRateUsd, s.directRateLkr);
        const otaStr = formatMoney(s.otaRateUsd, s.otaRateLkr);
        const tagsHtml = s.highlights.map((h) => `<li>${esc(h)}</li>`).join("");
        return `
          <article class="suite-spread${revClass} reveal">
            <figure class="suite-spread__media">
              <img src="${esc(s.image)}" alt="${esc(s.imageAlt)}" loading="lazy" decoding="async">
              <span class="suite-spread__badge">Save ${C.pricing.directDiscountPercent}% Direct</span>
            </figure>
            <div class="suite-spread__body">
              <p class="suite-spread__index">${esc(s.index)} / ${esc(s.category)}</p>
              <h3 class="suite-spread__name">${esc(s.name)}</h3>
              <ul class="suite-spread__specs">
                <li>${esc(s.size)}</li>
                <li>${esc(s.guests)}</li>
                <li>${esc(s.bed)}</li>
              </ul>
              <p class="suite-spread__desc">${esc(s.description)}</p>
              <ul class="suite-spread__tags">${tagsHtml}</ul>
              <div class="suite-spread__footer">
                <div class="suite-rate">
                  <span class="suite-rate__ota">Booking.com / Airbnb: <s>${esc(otaStr)}</s></span>
                  <div class="suite-rate__direct">
                    <strong>${esc(directStr)}</strong>
                    <span>/ night direct</span>
                  </div>
                </div>
                <button type="button" class="btn btn--clay" data-select-suite="${esc(s.id)}">
                  Reserve Suite · Save 10%
                </button>
              </div>
            </div>
          </article>`;
      })
      .join("");

    // Bind suite reserve buttons -> pre-select suite in booking widget & scroll smoothly
    document.querySelectorAll("[data-select-suite]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const suiteId = btn.getAttribute("data-select-suite");
        $("bk-room").value = suiteId;
        $("hq-room").value = suiteId;
        updateLiveQuote();
        const target = $("book");
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    // Update select labels & live quote
    populateRoomSelects(true);
    updateLiveQuote();
  }

  function populateRoomSelects(preserveSelection) {
    const prevBk = preserveSelection ? $("bk-room").value : "";
    const prevHq = preserveSelection ? $("hq-room").value : "";

    const optionsHtml = C.suites
      .map(
        (s) =>
          `<option value="${esc(s.id)}">${esc(s.name)} (${esc(
            formatMoney(s.directRateUsd, s.directRateLkr)
          )}/night)</option>`
      )
      .join("");

    const anyOption = `<option value="any">Any Available Suite (Best Rate)</option>`;
    $("bk-room").innerHTML = optionsHtml + anyOption;
    $("hq-room").innerHTML = optionsHtml + anyOption;

    if (prevBk) $("bk-room").value = prevBk;
    if (prevHq) $("hq-room").value = prevHq;
  }

  function populateGuestSelects() {
    const guestOptions = [
      "1 Guest",
      "2 Guests (Couple)",
      "3 Guests",
      "4 Guests (Family / Group)",
      "5–6 Guests (Multiple Suites)",
    ];
    const html = guestOptions
      .map((g, i) => `<option value="${esc(g)}"${i === 1 ? " selected" : ""}>${esc(g)}</option>`)
      .join("");
    $("bk-guests").innerHTML = html;
    $("hq-guests").innerHTML = html;
  }

  // ---- 4. Direct WhatsApp Booking Logic & Live Price Calculator ----
  function getSelectedSuite(roomId) {
    return C.suites.find((s) => s.id === roomId) || getLowestSuite();
  }

  function updateLiveQuote() {
    const inVal = $("bk-checkin").value;
    const outVal = $("bk-checkout").value;
    const roomId = $("bk-room").value;
    const suite = getSelectedSuite(roomId);
    const nights = diffNights(inVal, outVal);

    const errEl = $("booking-error");
    const previewEl = $("rate-preview");

    if (!nights || nights < 1) {
      previewEl.style.opacity = "0.55";
      $("rp-nights").textContent = "Select valid check-in & check-out dates";
      $("rp-save-pill").textContent = "Save 10% Direct";
      $("rp-direct-total").textContent = "—";
      $("rp-ota-total").textContent = "—";
      return;
    }

    errEl.hidden = true;
    previewEl.style.opacity = "1";

    const directUsd = suite.directRateUsd * nights;
    const otaUsd = suite.otaRateUsd * nights;
    const directLkr = suite.directRateLkr * nights;
    const otaLkr = suite.otaRateLkr * nights;

    const saveUsd = Math.max(0, otaUsd - directUsd);
    const saveLkr = Math.max(0, otaLkr - directLkr);

    const roomTitle = roomId === "any" ? `From ${suite.name}` : suite.name;
    $("rp-nights").textContent = `${nights} ${nights === 1 ? "night" : "nights"} · ${roomTitle}`;
    $("rp-save-pill").textContent = `You Save ${formatMoney(saveUsd, saveLkr)} Direct`;
    $("rp-direct-total").textContent = formatMoney(directUsd, directLkr);
    $("rp-ota-total").textContent = formatMoney(otaUsd, otaLkr);
  }

  function buildWhatsAppMessage(params) {
    const suite = getSelectedSuite(params.roomId);
    const roomLabel =
      params.roomId === "any"
        ? "Any Available Suite (Best Direct Rate)"
        : suite.name;
    const nights = diffNights(params.checkin, params.checkout);
    const directTotal = formatMoney(
      suite.directRateUsd * nights,
      suite.directRateLkr * nights
    );
    const otaTotal = formatMoney(
      suite.otaRateUsd * nights,
      suite.otaRateLkr * nights
    );

    const lines = [
      `Hello ${C.brand.name}!`,
      "",
      `I found your official website and would like to check direct availability (with the ${C.pricing.directDiscountPercent}% direct-booking rate):`,
      "",
      `• Suite / Villa: ${roomLabel}`,
      `• Check-in: ${formatHumanDate(params.checkin)}`,
      `• Check-out: ${formatHumanDate(params.checkout)} (${nights} ${nights === 1 ? "night" : "nights"})`,
      `• Guests: ${params.guests}`,
      `• Est. Direct Total: ${directTotal} (vs ~${otaTotal} on OTAs)`,
    ];

    if (params.name && params.name.trim()) {
      lines.push(`• Guest Name: ${params.name.trim()}`);
    }
    if (params.notes && params.notes.trim()) {
      lines.push(`• Special Request: ${params.notes.trim()}`);
    }

    lines.push("", "Could you please confirm if these dates are available? Thank you!");
    return lines.join("\n");
  }

  function openWhatsAppChat(params) {
    const nights = diffNights(params.checkin, params.checkout);
    const errEl = $("booking-error");
    if (!params.checkin || !params.checkout || nights < 1) {
      errEl.textContent = "Please choose a check-out date that is at least 1 night after check-in.";
      errEl.hidden = false;
      return;
    }
    errEl.hidden = true;
    const msg = buildWhatsAppMessage(params);
    const url = `https://wa.me/${C.contact.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function initDatesAndForms() {
    const today = new Date();
    const minStr = toISODate(today);
    const defaultIn = toISODate(addDays(today, 7));
    const defaultOut = toISODate(addDays(today, 10));

    const bkIn = $("bk-checkin");
    const bkOut = $("bk-checkout");
    const hqIn = $("hq-checkin");
    const hqOut = $("hq-checkout");

    [bkIn, hqIn].forEach((el) => {
      el.min = minStr;
      el.value = defaultIn;
    });
    [bkOut, hqOut].forEach((el) => {
      el.min = toISODate(addDays(today, 8));
      el.value = defaultOut;
    });

    function syncCheckin(src, peerIn, outA, outB) {
      peerIn.value = src.value;
      if (src.value) {
        const [y, m, d] = src.value.split("-").map(Number);
        const nextDay = toISODate(addDays(new Date(y, m - 1, d), 1));
        outA.min = nextDay;
        outB.min = nextDay;
        if (!outA.value || diffNights(src.value, outA.value) < 1) {
          outA.value = nextDay;
          outB.value = nextDay;
        }
      }
      updateLiveQuote();
    }

    bkIn.addEventListener("change", () => syncCheckin(bkIn, hqIn, bkOut, hqOut));
    hqIn.addEventListener("change", () => syncCheckin(hqIn, bkIn, hqOut, bkOut));

    bkOut.addEventListener("change", () => {
      hqOut.value = bkOut.value;
      updateLiveQuote();
    });
    hqOut.addEventListener("change", () => {
      bkOut.value = hqOut.value;
      updateLiveQuote();
    });

    $("bk-room").addEventListener("change", () => {
      $("hq-room").value = $("bk-room").value;
      updateLiveQuote();
    });
    $("hq-room").addEventListener("change", () => {
      $("bk-room").value = $("hq-room").value;
      updateLiveQuote();
    });
    $("bk-guests").addEventListener("change", () => {
      $("hq-guests").value = $("bk-guests").value;
    });
    $("hq-guests").addEventListener("change", () => {
      $("bk-guests").value = $("hq-guests").value;
    });

    // Main booking form submit -> opens pre-filled WhatsApp chat
    $("booking-form").addEventListener("submit", (e) => {
      e.preventDefault();
      openWhatsAppChat({
        checkin: bkIn.value,
        checkout: bkOut.value,
        guests: $("bk-guests").value,
        roomId: $("bk-room").value,
        name: $("bk-name").value,
        notes: $("bk-notes").value,
      });
    });

    // Hero quick bar submit -> syncs & opens pre-filled WhatsApp directly
    $("hero-quick-form").addEventListener("submit", (e) => {
      e.preventDefault();
      openWhatsAppChat({
        checkin: hqIn.value,
        checkout: hqOut.value,
        guests: $("hq-guests").value,
        roomId: $("hq-room").value,
        name: $("bk-name").value,
        notes: $("bk-notes").value,
      });
    });

    // Copy fallback button
    const copyBtn = $("bk-copy");
    copyBtn.addEventListener("click", async () => {
      const msg = buildWhatsAppMessage({
        checkin: bkIn.value,
        checkout: bkOut.value,
        guests: $("bk-guests").value,
        roomId: $("bk-room").value,
        name: $("bk-name").value,
        notes: $("bk-notes").value,
      });
      try {
        await navigator.clipboard.writeText(msg);
        copyBtn.textContent = "Inquiry copied to clipboard ✓";
        setTimeout(() => {
          copyBtn.textContent = "Copy inquiry text";
        }, 2500);
      } catch {
        window.prompt("Copy your WhatsApp booking message:", msg);
      }
    });
  }

  // ---- 5. Currency Switcher Bindings ----
  function initCurrencyToggles() {
    const btns = document.querySelectorAll("[data-currency]");
    function setCurrency(curr) {
      activeCurrency = curr;
      btns.forEach((b) => {
        const match = b.getAttribute("data-currency") === curr;
        b.classList.toggle("is-active", match);
        b.setAttribute("aria-pressed", String(match));
      });
      renderSuitesAndRates();
    }
    btns.forEach((b) => {
      b.addEventListener("click", () => setCurrency(b.getAttribute("data-currency")));
    });
  }

  // ---- 6. Mobile Navigation Drawer ----
  function initMobileNav() {
    const toggle = $("nav-toggle");
    const nav = $("nav");
    if (!toggle || !nav) return;

    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    }

    toggle.addEventListener("click", () => {
      setOpen(!nav.classList.contains("is-open"));
    });

    nav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => setOpen(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  // ---- Boot ----
  renderMeta();
  renderStatic();
  populateGuestSelects();
  populateRoomSelects(false);
  initDatesAndForms();
  renderSuitesAndRates();
  initCurrencyToggles();
  initMobileNav();
})();
