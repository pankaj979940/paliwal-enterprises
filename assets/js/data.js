/**
 * Paliwal Enterprises — Editable Business & Product Data
 * ------------------------------------------------------
 * Instructions for updating:
 * 1. Replace placeholder text marked with [ ... ] or `isPlaceholder: true`
 *    with actual product names, packaging details, variants, and photos.
 * 2. Keep `image` pointing to compressed files inside `assets/images/`.
 * 3. Do NOT add online checkout prices unless intended; this site is an
 *    enquiry-based wholesale & transport showcase.
 * 4. Compliance: Keep only permitted grocery, snack & confectionery items.
 */

window.PALIWAL_CONFIG = {
  businessName: {
    en: "Paliwal Enterprises",
    hi: "पालीवाल एंटरप्राइजेज"
  },
  phoneDisplay: "9799403096",
  phoneHref: "tel:+919799403096",
  whatsappBase: "https://wa.me/919799403096",
  whatsappDefaultMessage: {
    en: "Hello Paliwal Enterprises, I would like to enquire about your wholesale products / transport services.",
    hi: "नमस्ते पालीवाल एंटरप्राइजेज, मैं आपके थोक उत्पादों / परिवहन सेवाओं के बारे में जानकारी लेना चाहता हूँ।"
  }
};

window.PALIWAL_CATEGORIES = [
  {
    id: "all",
    label: { en: "All Products", hi: "सभी उत्पाद" }
  },
  {
    id: "ramesh-khokha",
    label: { en: "Ramesh Khokha Namkeen", hi: "रमेश खोखा नमकीन" }
  },
  {
    id: "snacks-confectionery",
    label: { en: "Other Snacks & Confectionery", hi: "अन्य स्नैक्स एवं कन्फेक्शनरी" }
  },
  {
    id: "grocery",
    label: { en: "Grocery & General Products", hi: "किराना एवं जनरल उत्पाद" }
  }
];

/**
 * Sample Editable Product Catalogue
 * All items below use clearly identified placeholder packaging/variant notes
 * and illustrative imagery until final business product details & photos are supplied.
 */
window.PALIWAL_PRODUCTS = [
  {
    id: "rk-bhujia",
    category: "ramesh-khokha",
    isPlaceholder: true,
    image: "assets/images/namkeen-bhujia.jpg",
    brand: {
      en: "Ramesh Khokha Namkeen",
      hi: "रमेश खोखा नमकीन"
    },
    name: {
      en: "Sev Bhujia (Sample Item)",
      hi: "सेव भुजिया (सैंपल उत्पाद)"
    },
    description: {
      en: "Crispy traditional namkeen variety from the Ramesh Khokha range. Actual product details to be updated.",
      hi: "रमेश खोखा रेंज से कुरकुरा पारंपरिक नमकीन। वास्तविक उत्पाद विवरण जल्द अपडेट किया जाएगा।"
    },
    packaging: {
      en: "[Pack size / wholesale carton — confirm on call]",
      hi: "[पैक साइज़ / थोक कार्टन — कॉल पर पुष्टि करें]"
    },
    variants: {
      en: ["Sample Variant A", "Sample Variant B"],
      hi: ["सैंपल प्रकार A", "सैंपल प्रकार B"]
    }
  },
  {
    id: "rk-mixture",
    category: "ramesh-khokha",
    isPlaceholder: true,
    image: "assets/images/namkeen-mixture.jpg",
    brand: {
      en: "Ramesh Khokha Namkeen",
      hi: "रमेश खोखा नमकीन"
    },
    name: {
      en: "Classic Mixture Namkeen (Sample Item)",
      hi: "क्लासिक मिक्सचर नमकीन (सैंपल उत्पाद)"
    },
    description: {
      en: "Savory blend of crunchy sev, lentils and peanuts. Replace with exact product name and photo.",
      hi: "कुरकुरी सेव, दाल और मूंगफली का स्वादिष्ट मिश्रण। वास्तविक नाम और फ़ोटो से बदलें।"
    },
    packaging: {
      en: "[Pack size / wholesale carton — confirm on call]",
      hi: "[पैक साइज़ / थोक कार्टन — कॉल पर पुष्टि करें]"
    },
    variants: {
      en: ["Retail Packs", "Bulk Supply"],
      hi: ["रिटेल पैक", "थोक सप्लाई"]
    }
  },
  {
    id: "rk-moongdal",
    category: "ramesh-khokha",
    isPlaceholder: true,
    image: "assets/images/namkeen-moongdal.jpg",
    brand: {
      en: "Ramesh Khokha Namkeen",
      hi: "रमेश खोखा नमकीन"
    },
    name: {
      en: "Salted Moong & Chana Dal (Sample Item)",
      hi: "नमकीन मूंग व चना दाल (सैंपल उत्पाद)"
    },
    description: {
      en: "Popular lentil-based tea-time namkeen supplied for shops and retailers. Sample listing.",
      hi: "दुकानदारों और रिटेलरों के लिए लोकप्रिय दाल नमकीन। यह एक सैंपल प्रविष्टि है।"
    },
    packaging: {
      en: "[Pack size / wholesale carton — confirm on call]",
      hi: "[पैक साइज़ / थोक कार्टन — कॉल पर पुष्टि करें]"
    },
    variants: {
      en: ["Variants on Enquiry"],
      hi: ["पूछताछ पर प्रकार"]
    }
  },
  {
    id: "rk-peanuts",
    category: "ramesh-khokha",
    isPlaceholder: true,
    image: "assets/images/namkeen-peanuts.jpg",
    brand: {
      en: "Ramesh Khokha Namkeen",
      hi: "रमेश खोखा नमकीन"
    },
    name: {
      en: "Masala Peanuts & Thick Sev (Sample Item)",
      hi: "मसाला मूंगफली व मोटी सेव (सैंपल उत्पाद)"
    },
    description: {
      en: "Placeholder card representing additional Ramesh Khokha Namkeen varieties available on request.",
      hi: "रमेश खोखा नमकीन की अन्य उपलब्ध वैरायटी को दर्शाने के लिए सैंपल कार्ड।"
    },
    packaging: {
      en: "[Pack size / wholesale carton — confirm on call]",
      hi: "[पैक साइज़ / थोक कार्टन — कॉल पर पुष्टि करें]"
    },
    variants: {
      en: ["Confirm Varieties on Call"],
      hi: ["कॉल पर वैरायटी जानें"]
    }
  },
  {
    id: "snack-confectionery",
    category: "snacks-confectionery",
    isPlaceholder: true,
    image: "assets/images/snacks-confectionery.jpg",
    brand: {
      en: "[Brand Name Placeholder]",
      hi: "[ब्रांड नाम प्लेसहोल्डर]"
    },
    name: {
      en: "Biscuits, Cookies & Confectionery (Sample)",
      hi: "बिस्किट, कुकीज़ व कन्फेक्शनरी (सैंपल)"
    },
    description: {
      en: "Permitted packaged biscuits, savory snacks and everyday confectionery items for retail counters.",
      hi: "रिटेल दुकानों के लिए अनुमत पैकेज्ड बिस्किट, स्नैक्स और दैनिक कन्फेक्शनरी उत्पाद।"
    },
    packaging: {
      en: "[Box / jar / carton details — confirm on call]",
      hi: "[बॉक्स / जार / कार्टन विवरण — कॉल पर पुष्टि करें]"
    },
    variants: {
      en: ["Multiple Flavours / Packs"],
      hi: ["विभिन्न फ्लेवर / पैक"]
    }
  },
  {
    id: "grocery-staples",
    category: "grocery",
    isPlaceholder: true,
    image: "assets/images/grocery-staples.jpg",
    brand: {
      en: "[Brand Name Placeholder]",
      hi: "[ब्रांड नाम प्लेसहोल्डर]"
    },
    name: {
      en: "Rice, Pulses, Spices & Grocery Staples (Sample)",
      hi: "चावल, दालें, मसाले व किराना सामग्री (सैंपल)"
    },
    description: {
      en: "Wholesale grocery staples & general store essentials (grains, pulses, spices, flour, sugar & oils). Sample entry to be updated with actual items.",
      hi: "थोक किराना व जनरल स्टोर सामग्री (अनाज, दालें, मसाले, आटा, चीनी व खाद्य तेल)। वास्तविक उत्पादों से अपडेट करने हेतु सैंपल प्रविष्टि।"
    },
    packaging: {
      en: "[Bag / pack / carton weight — confirm on call]",
      hi: "[बोरी / पैक / कार्टन वज़न — कॉल पर पुष्टि करें]"
    },
    variants: {
      en: ["Wholesale Bags", "Retail Packs"],
      hi: ["थोक बैग", "रिटेल पैक"]
    }
  }
];
