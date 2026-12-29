/**
 * Paliwal Enterprises — Frontend Interactivity
 * Handles:
 * - Full English / Hindi (i18n) language switching with persistence
 * - Category filtering & dynamic rendering from data.js
 * - Accessible mobile hamburger navigation drawer
 * - Active section scroll highlight & header elevation
 * - Pre-filled WhatsApp enquiry links
 */

(function () {
  "use strict";

  const STORAGE_KEY = "paliwal_lang";
  const DEFAULT_LANG = "en";

  const I18N = {
    en: {
      page_title: "Paliwal Enterprises | Wholesale Distribution & Transportation",
      meta_desc:
        "Paliwal Enterprises offers wholesale distribution of Ramesh Khokha Namkeen, permitted snacks, confectionery and grocery products along with goods transportation services via Mahindra Maxx vehicle. Call 9799403096.",
      skip_to_content: "Skip to main content",
      brand_name: "Paliwal Enterprises",
      brand_tagline: "Wholesale & Transport",
      nav_home: "Home",
      nav_products: "Products",
      nav_transport: "Transport Services",
      nav_about: "About Us",
      nav_contact: "Contact",
      menu_open_aria: "Open menu",
      menu_close_aria: "Close menu",
      mobile_direct_enquiry: "Direct Phone & WhatsApp Enquiry",
      btn_call_number: "Call 9799403096",
      btn_call_now: "Call Now",
      btn_whatsapp_enquiry: "WhatsApp Enquiry",
      label_whatsapp_short: "WhatsApp Enquiry",
      label_whatsapp_bar: "WhatsApp",
      hero_eyebrow: "Wholesale Distribution & Transportation",
      hero_headline:
        "Your Trusted Partner in Wholesale Distribution & Transportation",
      hero_subtitle:
        "We provide quality namkeen and grocery products along with dependable transportation services for businesses and customers.",
      btn_explore_products: "Explore Products",
      btn_transport_services: "Our Transport Services",
      label_call_direct: "Direct Call:",
      illustrative_visual: "Illustrative Visual",
      hero_img_alt:
        "Indian namkeen snacks display and goods delivery vehicle for Paliwal Enterprises",
      hero_card_line_label: "Primary Product Line",
      hero_card_line_value: "Ramesh Khokha Namkeen",
      hero_card_vehicle_label: "Goods Vehicle",
      hero_card_vehicle_value: "Mahindra Maxx",
      hl_1_title: "Ramesh Khokha Namkeen",
      hl_1_desc: "Primary wholesale namkeen range",
      hl_2_title: "Grocery & Confectionery",
      hl_2_desc: "Permitted daily essentials & snacks",
      hl_3_title: "Mahindra Maxx Transport",
      hl_3_desc: "Own goods delivery vehicle",
      hl_4_title: "Direct Phone Enquiry",
      hl_4_desc: "No middlemen — call 9799403096",
      products_eyebrow: "Wholesale Catalogue",
      products_title: "Our Product Categories",
      products_subtitle:
        "Browse our wholesale categories below. For current varieties, pack sizes and prices, please call or message us directly.",
      catalogue_notice:
        "<strong>Sample Catalogue Notice:</strong> Items, packaging notes and photos shown below are editable placeholders until final product details and actual photographs are supplied. No prices or stock quantities are listed online — call <strong>9799403096</strong> for current wholesale rates.",
      badge_sample: "Sample Item",
      label_packaging: "Packaging:",
      btn_call_for_price: "Call for Price",
      wa_product_tooltip: "Enquire on WhatsApp about",
      catalogue_more_text:
        "Looking for a specific namkeen variety or bulk grocery requirement?",
      btn_call_confirm_stock: "Call to Confirm Varieties & Prices",
      transport_eyebrow: "Transportation Services",
      transport_title:
        "Dependable Goods Transport with Our Mahindra Maxx Vehicle",
      transport_lead:
        "Alongside wholesale product distribution, Paliwal Enterprises provides goods transportation and delivery services using our own Mahindra Maxx goods vehicle.",
      transport_img_alt:
        "White pickup goods delivery vehicle representing Mahindra Maxx transport services",
      transport_photo_caption: "Mahindra Maxx Goods Vehicle • Illustrative Photo",
      tr_1_title: "Goods Transportation",
      tr_1_desc:
        "Direct movement of packed cartons, wholesale stock and general goods.",
      tr_2_title: "Local Goods Delivery",
      tr_2_desc:
        "Coordinated local drop-off support arranged directly by phone.",
      tr_3_title: "Shop-to-Shop Transportation",
      tr_3_desc:
        "Convenient transfers between wholesale points and retail shops.",
      tr_4_title: "Business & Individual Enquiries",
      tr_4_desc:
        "Open to transport requests from other businesses as well as individuals.",
      transport_disclaimer:
        "Route availability, load suitability, timings and transport charges are confirmed directly on call.",
      btn_transport_enquiry: "Call for Transport Enquiry",
      wa_transport_msg:
        "Hello Paliwal Enterprises, I would like to enquire about goods transportation services using your Mahindra Maxx vehicle.",
      about_eyebrow: "Who We Are",
      about_title: "About Paliwal Enterprises",
      about_img_alt: "Clean organized wholesale distribution storage warehouse",
      about_description:
        "Paliwal Enterprises is engaged in wholesale distribution of quality namkeen and grocery products. We aim to serve retailers, shopkeepers and individual customers with dependable service. Alongside product distribution, we also provide goods transportation services.",
      step_1_title: "Browse Categories",
      step_1_desc:
        "Explore Ramesh Khokha Namkeen, snacks, confectionery and grocery sections.",
      step_2_title: "Call or WhatsApp",
      step_2_desc:
        "Speak directly with us to check product varieties, packaging and current rates.",
      step_3_title: "Coordinate Delivery",
      step_3_desc:
        "Arrange collection or discuss goods transport using our Mahindra Maxx vehicle.",
      contact_eyebrow: "Get In Touch",
      contact_title: "Contact Paliwal Enterprises",
      contact_subtitle:
        "For wholesale product prices, bulk enquiries or goods transportation bookings, reach out directly by phone or WhatsApp.",
      contact_direct_badge: "Direct Enquiry",
      contact_card_desc: "Wholesale Distribution & Goods Transportation",
      label_phone: "Phone Number",
      label_hours: "Business Hours",
      hours_placeholder: "[Business Hours Placeholder — Call to confirm]",
      location_heading: "Business Location",
      location_placeholder:
        "[Business Address Placeholder — Full shop/godown address, city, state and PIN code will be added here]",
      map_placeholder_title: "Google Maps Location Placeholder",
      map_placeholder_desc:
        "Embed or link the exact Google Maps pin once the business address is provided.",
      footer_desc:
        "Wholesale distribution of Ramesh Khokha Namkeen, permitted snacks, confectionery and grocery products, alongside Mahindra Maxx goods transportation services.",
      footer_quick_links: "Quick Links",
      footer_contact_heading: "Contact",
      footer_whatsapp: "WhatsApp: 9799403096",
      footer_location_placeholder: "[Business Location Placeholder]",
      footer_note:
        "Wholesale showcase & transport enquiries only — no online sales.",
      no_products: "No products found in this category."
    },
    hi: {
      page_title: "पालीवाल एंटरप्राइजेज | थोक वितरण एवं परिवहन सेवाएं",
      meta_desc:
        "पालीवाल एंटरप्राइजेज रमेश खोखा नमकीन, अनुमत स्नैक्स, कन्फेक्शनरी और किराना उत्पादों के थोक वितरण के साथ महिंद्रा मैक्स वाहन द्वारा माल परिवहन सेवाएं प्रदान करता है। कॉल करें: 9799403096।",
      skip_to_content: "मुख्य सामग्री पर जाएं",
      brand_name: "पालीवाल एंटरप्राइजेज",
      brand_tagline: "थोक वितरण व परिवहन",
      nav_home: "होम",
      nav_products: "उत्पाद",
      nav_transport: "परिवहन सेवाएं",
      nav_about: "हमारे बारे में",
      nav_contact: "संपर्क करें",
      menu_open_aria: "मेनू खोलें",
      menu_close_aria: "मेनू बंद करें",
      mobile_direct_enquiry: "सीधी फ़ोन व व्हाट्सएप पूछताछ",
      btn_call_number: "कॉल करें 9799403096",
      btn_call_now: "अभी कॉल करें",
      btn_whatsapp_enquiry: "व्हाट्सएप पर संपर्क करें",
      label_whatsapp_short: "व्हाट्सएप पूछताछ",
      label_whatsapp_bar: "व्हाट्सएप",
      hero_eyebrow: "थोक वितरण और परिवहन सेवाएं",
      hero_headline:
        "थोक वितरण और परिवहन सेवाओं में आपका विश्वसनीय साथी",
      hero_subtitle:
        "हम व्यवसायों और ग्राहकों के लिए गुणवत्तापूर्ण नमकीन एवं किराना उत्पादों के साथ-साथ भरोसेमंद परिवहन सेवाएं प्रदान करते हैं।",
      btn_explore_products: "उत्पाद देखें",
      btn_transport_services: "हमारी परिवहन सेवाएं",
      label_call_direct: "सीधी कॉल:",
      illustrative_visual: "उदाहरण चित्र",
      hero_img_alt:
        "पालीवाल एंटरप्राइजेज के लिए भारतीय नमकीन स्नैक्स और माल परिवहन वाहन का दृश्य",
      hero_card_line_label: "मुख्य उत्पाद रेंज",
      hero_card_line_value: "रमेश खोखा नमकीन",
      hero_card_vehicle_label: "माल वाहन",
      hero_card_vehicle_value: "महिंद्रा मैक्स",
      hl_1_title: "रमेश खोखा नमकीन",
      hl_1_desc: "मुख्य थोक नमकीन रेंज",
      hl_2_title: "किराना व कन्फेक्शनरी",
      hl_2_desc: "अनुमत दैनिक आवश्यकता के उत्पाद",
      hl_3_title: "महिंद्रा मैक्स परिवहन",
      hl_3_desc: "अपना माल डिलीवरी वाहन",
      hl_4_title: "सीधी फ़ोन पूछताछ",
      hl_4_desc: "सीधे कॉल करें — 9799403096",
      products_eyebrow: "थोक उत्पाद सूची",
      products_title: "हमारे उत्पाद वर्ग",
      products_subtitle:
        "नीचे हमारे थोक उत्पाद वर्ग देखें। वर्तमान वैरायटी, पैक साइज़ और कीमतों की जानकारी के लिए सीधे कॉल या व्हाट्सएप करें।",
      catalogue_notice:
        "<strong>सैंपल कैटलॉग सूचना:</strong> नीचे दिखाए गए उत्पाद, पैकेजिंग विवरण और फ़ोटो संपादन योग्य प्लेसहोल्डर हैं, जिन्हें वास्तविक विवरण और फ़ोटो मिलने पर अपडेट किया जाएगा। ऑनलाइन कीमत या स्टॉक मात्रा नहीं दी गई है — वर्तमान थोक भाव के लिए <strong>9799403096</strong> पर कॉल करें।",
      badge_sample: "सैंपल उत्पाद",
      label_packaging: "पैकेजिंग:",
      btn_call_for_price: "कीमत के लिए कॉल करें",
      wa_product_tooltip: "व्हाट्सएप पर जानकारी लें:",
      catalogue_more_text:
        "क्या आप किसी विशेष नमकीन वैरायटी या थोक किराना सामान के बारे में जानना चाहते हैं?",
      btn_call_confirm_stock: "वैरायटी और कीमत जानने के लिए कॉल करें",
      transport_eyebrow: "परिवहन सेवाएं",
      transport_title:
        "हमारे महिंद्रा मैक्स वाहन द्वारा भरोसेमंद माल परिवहन",
      transport_lead:
        "थोक उत्पाद वितरण के साथ-साथ, पालीवाल एंटरप्राइजेज अपने महिंद्रा मैक्स माल वाहन के माध्यम से माल परिवहन और डिलीवरी सेवाएं भी प्रदान करता है।",
      transport_img_alt:
        "महिंद्रा मैक्स परिवहन सेवा को दर्शाता सफेद पिकअप माल वाहन",
      transport_photo_caption: "महिंद्रा मैक्स माल वाहन • उदाहरण फ़ोटो",
      tr_1_title: "माल परिवहन सेवा",
      tr_1_desc:
        "पैक किए गए कार्टन, थोक स्टॉक और सामान्य सामान की सीधी ढुलाई।",
      tr_2_title: "स्थानीय माल डिलीवरी",
      tr_2_desc: "फ़ोन पर समन्वय द्वारा स्थानीय डिलीवरी सहायता।",
      tr_3_title: "दुकान-से-दुकान परिवहन",
      tr_3_desc:
        "थोक केंद्रों और रिटेल दुकानों के बीच सुविधाजनक माल ट्रांसफ़र।",
      tr_4_title: "व्यवसाय व व्यक्तिगत पूछताछ",
      tr_4_desc:
        "अन्य व्यवसायों के साथ-साथ व्यक्तिगत ग्राहकों की परिवहन पूछताछ का भी स्वागत है।",
      transport_disclaimer:
        "रूट उपलब्धता, सामान की उपयुक्तता, समय और परिवहन शुल्क की पुष्टि सीधे कॉल पर की जाती है।",
      btn_transport_enquiry: "परिवहन पूछताछ के लिए कॉल करें",
      wa_transport_msg:
        "नमस्ते पालीवाल एंटरप्राइजेज, मैं आपके महिंद्रा मैक्स वाहन द्वारा माल परिवहन सेवा के बारे में जानकारी लेना चाहता हूँ।",
      about_eyebrow: "हमारे बारे में",
      about_title: "पालीवाल एंटरप्राइजेज के बारे में",
      about_img_alt: "स्वच्छ और सुव्यवस्थित थोक वितरण गोदाम",
      about_description:
        "पालीवाल एंटरप्राइजेज गुणवत्तापूर्ण नमकीन और किराना उत्पादों के थोक वितरण में कार्यरत है। हमारा उद्देश्य रिटेलरों, दुकानदारों और सामान्य ग्राहकों को भरोसेमंद सेवा प्रदान करना है। उत्पाद वितरण के साथ-साथ हम माल परिवहन सेवाएं भी उपलब्ध कराते हैं।",
      step_1_title: "उत्पाद वर्ग देखें",
      step_1_desc:
        "रमेश खोखा नमकीन, स्नैक्स, कन्फेक्शनरी और किराना श्रेणियां देखें।",
      step_2_title: "कॉल या व्हाट्सएप करें",
      step_2_desc:
        "वैरायटी, पैकेजिंग और वर्तमान दरों के लिए सीधे हमसे बात करें।",
      step_3_title: "डिलीवरी की व्यवस्था करें",
      step_3_desc:
        "सामान लेने या महिंद्रा मैक्स वाहन से परिवहन की जानकारी लें।",
      contact_eyebrow: "संपर्क सूत्र",
      contact_title: "पालीवाल एंटरप्राइजेज से संपर्क करें",
      contact_subtitle:
        "थोक उत्पाद भाव, बल्क ऑर्डर पूछताछ या माल परिवहन बुकिंग के लिए सीधे फ़ोन या व्हाट्सएप पर संपर्क करें।",
      contact_direct_badge: "सीधी पूछताछ",
      contact_card_desc: "थोक वितरण एवं माल परिवहन सेवाएं",
      label_phone: "फ़ोन नंबर",
      label_hours: "कार्य समय",
      hours_placeholder: "[कार्य समय प्लेसहोल्डर — कॉल पर पुष्टि करें]",
      location_heading: "व्यावसायिक पता",
      location_placeholder:
        "[पता प्लेसहोल्डर — पूरा दुकान/गोदाम पता, शहर, राज्य और पिन कोड यहाँ जोड़ा जाएगा]",
      map_placeholder_title: "गूगल मैप्स लोकेशन प्लेसहोल्डर",
      map_placeholder_desc:
        "व्यावसायिक पता उपलब्ध होने पर यहाँ सटीक गूगल मैप्स पिन लिंक जोड़ा जाएगा।",
      footer_desc:
        "रमेश खोखा नमकीन, अनुमत स्नैक्स, कन्फेक्शनरी और किराना उत्पादों का थोक वितरण, साथ ही महिंद्रा मैक्स माल परिवहन सेवाएं।",
      footer_quick_links: "त्वरित लिंक",
      footer_contact_heading: "संपर्क",
      footer_whatsapp: "व्हाट्सएप: 9799403096",
      footer_location_placeholder: "[व्यवसाय स्थान प्लेसहोल्डर]",
      footer_note:
        "केवल थोक उत्पाद परिचय और परिवहन पूछताछ — ऑनलाइन बिक्री नहीं।",
      no_products: "इस वर्ग में कोई उत्पाद नहीं मिला।"
    }
  };

  let currentLang = getSavedLang();
  let activeCategory = "all";

  const config = window.PALIWAL_CONFIG;
  const categories = window.PALIWAL_CATEGORIES || [];
  const products = window.PALIWAL_PRODUCTS || [];

  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const siteHeader = document.getElementById("site-header");
  const categoryTabsEl = document.getElementById("category-tabs");
  const productGridEl = document.getElementById("product-grid");
  const yearEl = document.getElementById("current-year");

  function getSavedLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "hi" || saved === "en") return saved;
    } catch (_) {
      // Ignore storage errors in restricted contexts
    }
    return DEFAULT_LANG;
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      // Ignore storage errors
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function buildWhatsAppUrl(message) {
    return `${config.whatsappBase}?text=${encodeURIComponent(message)}`;
  }

  function updateCopyright(lang) {
    const year = new Date().getFullYear();
    const el = document.querySelector('[data-i18n="footer_copyright"]');
    if (!el) return;
    if (lang === "hi") {
      el.innerHTML = `&copy; <span id="current-year">${year}</span> पालीवाल एंटरप्राइजेज। सर्वाधिकार सुरक्षित।`;
    } else {
      el.innerHTML = `&copy; <span id="current-year">${year}</span> Paliwal Enterprises. All rights reserved.`;
    }
  }

  function applyLanguage(lang) {
    currentLang = lang;
    saveLang(lang);

    const dict = I18N[lang];
    document.documentElement.lang = lang;
    document.title = dict.page_title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", dict.meta_desc);
    }

    // Update plain text elements
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key || key === "footer_copyright" || !(key in dict)) return;
      if (key === "catalogue_notice") {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    });

    // Update alt attributes
    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const key = el.getAttribute("data-i18n-alt");
      if (key && key in dict) {
        el.setAttribute("alt", dict[key]);
      }
    });

    // Update language switcher buttons
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const isActive = btn.getAttribute("data-lang-btn") === lang;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    // Update WhatsApp links with pre-filled bilingual messages
    const defaultWaUrl = buildWhatsAppUrl(config.whatsappDefaultMessage[lang]);
    document.querySelectorAll("[data-wa-link]").forEach((el) => {
      el.setAttribute("href", defaultWaUrl);
    });

    const transportWaUrl = buildWhatsAppUrl(dict.wa_transport_msg);
    document.querySelectorAll("[data-wa-transport]").forEach((el) => {
      el.setAttribute("href", transportWaUrl);
    });

    // Update menu toggle aria-label
    if (menuToggle) {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute(
        "aria-label",
        expanded ? dict.menu_close_aria : dict.menu_open_aria
      );
    }

    updateCopyright(lang);
    renderCategories();
    renderProducts();
  }

  function renderCategories() {
    if (!categoryTabsEl) return;
    categoryTabsEl.innerHTML = categories
      .map((cat) => {
        const isActive = cat.id === activeCategory;
        return `
          <button
            type="button"
            class="filter-tab${isActive ? " is-active" : ""}"
            role="tab"
            aria-selected="${isActive}"
            data-category="${escapeHtml(cat.id)}"
          >${escapeHtml(cat.label[currentLang])}</button>
        `;
      })
      .join("");
  }

  function renderProducts() {
    if (!productGridEl) return;
    const dict = I18N[currentLang];
    const filtered =
      activeCategory === "all"
        ? products
        : products.filter((p) => p.category === activeCategory);

    if (!filtered.length) {
      productGridEl.innerHTML = `<p class="empty-state">${escapeHtml(
        dict.no_products
      )}</p>`;
      return;
    }

    productGridEl.innerHTML = filtered
      .map((product) => {
        const name = product.name[currentLang];
        const brand = product.brand[currentLang];
        const desc = product.description[currentLang];
        const packaging = product.packaging[currentLang];
        const variants = product.variants ? product.variants[currentLang] : [];

        const waMsg =
          currentLang === "hi"
            ? `नमस्ते पालीवाल एंटरप्राइजेज, मैं "${name}" के बारे में थोक कीमत और जानकारी चाहता हूँ।`
            : `Hello Paliwal Enterprises, I would like to enquire about the wholesale price and details for "${name}".`;

        const variantsHtml = variants.length
          ? `<div class="variant-pills">${variants
              .map((v) => `<span class="variant-pill">${escapeHtml(v)}</span>`)
              .join("")}</div>`
          : "";

        return `
          <article class="product-card" data-category="${escapeHtml(product.category)}">
            <div class="product-media">
              <img
                src="${escapeHtml(product.image)}"
                alt="${escapeHtml(name)}"
                width="800"
                height="600"
                loading="lazy"
                decoding="async"
              >
              ${
                product.isPlaceholder
                  ? `<span class="sample-badge">${escapeHtml(dict.badge_sample)}</span>`
                  : ""
              }
            </div>
            <div class="product-body">
              <p class="product-brand">${escapeHtml(brand)}</p>
              <h3 class="product-name">${escapeHtml(name)}</h3>
              <p class="product-desc">${escapeHtml(desc)}</p>

              <div class="product-meta">
                <div class="meta-row">
                  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12"/></svg>
                  <span><strong>${escapeHtml(dict.label_packaging)}</strong> ${escapeHtml(packaging)}</span>
                </div>
                ${variantsHtml}
              </div>

              <div class="product-actions">
                <a href="${escapeHtml(config.phoneHref)}" class="btn btn-primary product-call-btn">
                  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  <span>${escapeHtml(dict.btn_call_for_price)}</span>
                </a>
                <a
                  href="${escapeHtml(buildWhatsAppUrl(waMsg))}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="product-wa-btn"
                  aria-label="${escapeHtml(dict.wa_product_tooltip)} ${escapeHtml(name)}"
                  title="${escapeHtml(dict.wa_product_tooltip)} ${escapeHtml(name)}"
                >
                  <svg class="icon icon-fill" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2a9.94 9.94 0 0 0-8.49 15.1L2 22l5.06-1.33A9.94 9.94 0 1 0 12.04 2zm5.79 14.12c-.24.68-1.41 1.3-1.94 1.36-.49.05-1.1.07-1.78-.15-.42-.14-.95-.31-1.64-.61-2.88-1.25-4.76-4.16-4.9-4.35-.14-.19-1.17-1.56-1.17-2.97s.74-2.1 1-2.39c.26-.29.57-.36.76-.36h.55c.17 0 .4-.07.62.47.24.57.81 1.98.88 2.12.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.62-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.64-.14.26.1 1.65.78 1.94.92.29.14.48.22.55.34.07.12.07.7-.17 1.37z"/></svg>
                </a>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // Mobile Menu Controls
  function setMenuOpen(open) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute(
      "aria-label",
      open ? I18N[currentLang].menu_close_aria : I18N[currentLang].menu_open_aria
    );
    mobileMenu.hidden = !open;
    document.body.classList.toggle("menu-open", open);
  }

  function initEvents() {
    // Language switcher click
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.getAttribute("data-lang-btn");
        if (nextLang && nextLang !== currentLang) {
          applyLanguage(nextLang);
        }
      });
    });

    // Category filter click
    if (categoryTabsEl) {
      categoryTabsEl.addEventListener("click", (event) => {
        const tab = event.target.closest("[data-category]");
        if (!tab) return;
        activeCategory = tab.getAttribute("data-category");
        renderCategories();
        renderProducts();
      });
    }

    // Mobile hamburger toggle
    if (menuToggle) {
      menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        setMenuOpen(!isOpen);
      });
    }

    // Close mobile menu when clicking a link
    if (mobileMenu) {
      mobileMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setMenuOpen(false));
      });
    }

    // Close mobile menu on Escape or resize to desktop
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 960) {
        setMenuOpen(false);
      }
    });

    // Header scroll shadow
    window.addEventListener(
      "scroll",
      () => {
        if (siteHeader) {
          siteHeader.classList.toggle("is-scrolled", window.scrollY > 12);
        }
      },
      { passive: true }
    );
  }

  // Active Section Scroll Spy
  function initScrollSpy() {
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".desktop-nav .nav-link, .mobile-nav .mobile-nav-link");
    if (!("IntersectionObserver" in window) || !sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            const matches = link.getAttribute("href") === `#${id}`;
            link.classList.toggle("is-active", matches);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  // Subtle Section Reveal Animation
  function initReveal() {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const targets = document.querySelectorAll(
      ".highlight-item, .transport-media, .transport-content, .about-media, .about-content, .contact-card"
    );

    targets.forEach((el) => el.classList.add("reveal"));

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((el) => observer.observe(el));
  }

  // Boot
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
  initEvents();
  applyLanguage(currentLang);
  initScrollSpy();
  initReveal();
})();
