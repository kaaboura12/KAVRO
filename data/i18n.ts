export type Locale = "en" | "fr" | "ar";

export interface UiDictionary {
  dir: "ltr" | "rtl";
  announcement: string;
  nav: {
    home: string;
    shop: string;
    ourStory: string;
    faq: string;
    contact: string;
    maglock: string;
  };
  actions: {
    searchProducts: string;
    customerAccount: string;
    shoppingBag: string;
    openMenu: string;
    closeMenu: string;
    join: string;
  };
  footer: {
    tagline: string;
    description: string;
    navigation: string;
    support: string;
    deliveryInfo: string;
    returnsPolicy: string;
    contactSupport: string;
    privacyTerms: string;
    newsletter: string;
    newsletterDesc: string;
    newsletterSuccess: string;
    copyright: string;
  };
  cart: {
    title: string;
    emptyTitle: string;
    emptyDesc: string;
    shopMaglock: string;
    viewBag: string;
    proceedToCheckout: string;
    subtotal: string;
    delivery: string;
    total: string;
  };
}

export const DICTIONARIES: Record<Locale, UiDictionary> = {
  en: {
    dir: "ltr",
    announcement:
      "FIRST DROP: KAVRO MAGLOCK NOW LIVE · CASH ON DELIVERY ACROSS ALL 24 TUNISIAN GOVERNORATES",
    nav: {
      home: "Home",
      shop: "Shop",
      ourStory: "Our Story",
      faq: "FAQ",
      contact: "Contact",
      maglock: "KAVRO MAGLOCK",
    },
    actions: {
      searchProducts: "Search products",
      customerAccount: "Customer support",
      shoppingBag: "Shopping bag",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      join: "JOIN",
    },
    footer: {
      tagline: "POWER. PRECISION. INNOVATION.",
      description:
        "Premium fitness accessories engineered in Tunisia. Built for your every rep.",
      navigation: "NAVIGATION",
      support: "SUPPORT & POLICIES",
      deliveryInfo: "Delivery Information (Tunisia)",
      returnsPolicy: "Returns Policy",
      contactSupport: "Contact Support",
      privacyTerms: "Privacy Policy & Terms",
      newsletter: "NEWSLETTER",
      newsletterDesc: "Early access to new KAVRO drops.",
      newsletterSuccess: "You are on the early-access list.",
      copyright: "© 2026 KAVRO. ALL RIGHTS RESERVED. TUNISIA.",
    },
    cart: {
      title: "SHOPPING BAG",
      emptyTitle: "YOUR BAG IS EMPTY",
      emptyDesc:
        "Discover KAVRO MAGLOCK — the magnetic performance towel engineered for every rep.",
      shopMaglock: "SHOP KAVRO MAGLOCK",
      viewBag: "VIEW FULL BAG",
      proceedToCheckout: "PROCEED TO CHECKOUT",
      subtotal: "Subtotal",
      delivery: "Delivery (Tunisia)",
      total: "TOTAL",
    },
  },
  fr: {
    dir: "ltr",
    announcement:
      "PREMIER DROP : KAVRO MAGLOCK DISPONIBLE · PAIEMENT À LA LIVRAISON DANS LES 24 GOUVERNORATS",
    nav: {
      home: "Accueil",
      shop: "Boutique",
      ourStory: "Notre Histoire",
      faq: "FAQ",
      contact: "Contact",
      maglock: "KAVRO MAGLOCK",
    },
    actions: {
      searchProducts: "Rechercher des produits",
      customerAccount: "Support client",
      shoppingBag: "Panier",
      openMenu: "Ouvrir le menu",
      closeMenu: "Fermer le menu",
      join: "REJOINDRE",
    },
    footer: {
      tagline: "POWER. PRECISION. INNOVATION.",
      description:
        "Accessoires de fitness haut de gamme conçus en Tunisie. Pensés pour chaque répétition.",
      navigation: "NAVIGATION",
      support: "SUPPORT & POLITIQUES",
      deliveryInfo: "Livraison (Tunisie)",
      returnsPolicy: "Politique de retour",
      contactSupport: "Contacter le support",
      privacyTerms: "Confidentialité & Conditions",
      newsletter: "NEWSLETTER",
      newsletterDesc: "Accès anticipé aux prochains drops KAVRO.",
      newsletterSuccess: "Vous êtes inscrit à la liste d'accès anticipé.",
      copyright: "© 2026 KAVRO. TOUS DROITS RÉSERVÉS. TUNISIE.",
    },
    cart: {
      title: "PANIER",
      emptyTitle: "VOTRE PANIER EST VIDE",
      emptyDesc:
        "Découvrez KAVRO MAGLOCK — la serviette magnétique de performance.",
      shopMaglock: "DÉCOUVRIR MAGLOCK",
      viewBag: "VOIR LE PANIER",
      proceedToCheckout: "PASSER LA COMMANDE",
      subtotal: "Sous-total",
      delivery: "Livraison (Tunisie)",
      total: "TOTAL",
    },
  },
  ar: {
    dir: "rtl",
    announcement:
      "الإصدار الأول: KAVRO MAGLOCK متوفر الآن · الدفع عند الاستلام في جميع الولايات الـ 24",
    nav: {
      home: "الرئيسية",
      shop: "المتجر",
      ourStory: "قصتنا",
      faq: "الأسئلة الشائعة",
      contact: "اتصل بنا",
      maglock: "KAVRO MAGLOCK",
    },
    actions: {
      searchProducts: "البحث عن المنتجات",
      customerAccount: "خدمة العملاء",
      shoppingBag: "حقيبة التسوق",
      openMenu: "فتح القائمة",
      closeMenu: "إغلاق القائمة",
      join: "اشترك",
    },
    footer: {
      tagline: "POWER. PRECISION. INNOVATION.",
      description:
        "إكسسوارات رياضية فاخرة مصممة في تونس. مصممة لكل تكرار.",
      navigation: "التنقل",
      support: "الدعم والسياسات",
      deliveryInfo: "معلومات التوصيل (تونس)",
      returnsPolicy: "سياسة الاسترجاع",
      contactSupport: "تواصل مع الدعم",
      privacyTerms: "الخصوصية والشروط",
      newsletter: "النشرة البريدية",
      newsletterDesc: "وصول مبكر لإصدارات KAVRO القادمة.",
      newsletterSuccess: "تم تسجيلك في قائمة الوصول المبكر.",
      copyright: "© 2026 KAVRO. جميع الحقوق محفوظة. تونس.",
    },
    cart: {
      title: "حقيبة التسوق",
      emptyTitle: "حقيبتك فارغة",
      emptyDesc: "اكتشف KAVRO MAGLOCK — المنشفة المغناطيسية للأداء الرياضي.",
      shopMaglock: "تسوق MAGLOCK",
      viewBag: "عرض الحقيبة",
      proceedToCheckout: "إتمام الطلب",
      subtotal: "المجموع الفرعي",
      delivery: "التوصيل (تونس)",
      total: "الإجمالي",
    },
  },
};

