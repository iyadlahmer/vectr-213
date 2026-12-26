import type { Locale } from './products';

export interface TranslationDictionary {
  localeLabel: string;
  localeShort: string;
  dir: 'ltr' | 'rtl';
  nav: {
    drops: string;
    techwear: string;
    explodedSpec: string;
    fitBundles: string;
    wilayas: string;
    cartAria: string;
    openMenuAria: string;
    closeMenuAria: string;
    switchLocaleAria: string;
  };
  hero: {
    trustPill: string;
    headlineLine1: string;
    headlineAccent: string;
    headlineLine2: string;
    subcopy: string;
    primaryCta: string;
    secondaryCta: string;
    scrollCue: string;
    featuredCallout: string;
    inspectDropCta: string;
    dispatchBadge: string;
  };
  kpi: {
    wilayasLabel: string;
    wilayasSub: string;
    fitsLabel: string;
    fitsSub: string;
    legitLabel: string;
    legitSub: string;
  };
  marquee: string[];
  vault: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabs: {
      all: string;
      tn: string;
      nikeTech: string;
      techwear: string;
      gear: string;
    };
    sortLabel: string;
    sortOptions: {
      featured: string;
      priceAsc: string;
      priceDesc: string;
    };
    showingCount: string;
    status: {
      'in-stock': string;
      limited: string;
      'pre-order': string;
    };
    card: {
      pocketToggle: string;
      pocketClose: string;
      selectSize: string;
      addToBag: string;
      added: string;
      specFlip: string;
      flipBack: string;
      quickView: string;
      passportTitle: string;
      fitGuideLabel: string;
      legitCodeLabel: string;
      codEstLabel: string;
    };
  };
  exploded: {
    eyebrow: string;
    title: string;
    subtitle: string;
    specimenTn: string;
    specimenShell: string;
    sliderLabel: string;
    assembled: string;
    explodedState: string;
    presetAssembled: string;
    presetHalf: string;
    presetFull: string;
    shopSpecimen: string;
    mobileAccordionHint: string;
  };
  bundles: {
    eyebrow: string;
    title: string;
    subtitle: string;
    mostClaimed: string;
    includedGear: string;
    retailLabel: string;
    savePrefix: string;
    bundlePriceLabel: string;
    claimCta: string;
    claimedToast: string;
    sizeForLabel: string;
  };
  wilayaSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    selectWilayaLabel: string;
    stopDeskTitle: string;
    stopDeskDesc: string;
    homeDeliveryTitle: string;
    homeDeliveryDesc: string;
    etaLabel: string;
    guarantee1Title: string;
    guarantee1Desc: string;
    guarantee2Title: string;
    guarantee2Desc: string;
    guarantee3Title: string;
    guarantee3Desc: string;
  };
  cart: {
    title: string;
    emptyTitle: string;
    emptyDesc: string;
    browseVault: string;
    sizeLabel: string;
    removeAria: string;
    decreaseAria: string;
    increaseAria: string;
    promoPlaceholder: string;
    promoApply: string;
    promoApplied: string;
    promoInvalid: string;
    promoHint: string;
    promoRemove: string;
    subtotal: string;
    discount: string;
    shippingNote: string;
    checkoutCta: string;
    clearCart: string;
  };
  checkout: {
    title: string;
    subtitle: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    wilayaLabel: string;
    addressLabel: string;
    addressPlaceholder: string;
    deliveryMethodLabel: string;
    stopDeskOption: string;
    stopDeskSub: string;
    homeOption: string;
    homeSub: string;
    summaryTitle: string;
    shippingLabel: string;
    totalCodLabel: string;
    confirmCodCta: string;
    whatsappOrderCta: string;
    errors: {
      nameRequired: string;
      phoneInvalid: string;
      cartEmpty: string;
    };
    receipt: {
      badge: string;
      title: string;
      subtitle: string;
      trackingLabel: string;
      copyId: string;
      copied: string;
      customerLabel: string;
      destinationLabel: string;
      deliveryModeLabel: string;
      amountDueLabel: string;
      whatsappFollowup: string;
      doneCta: string;
    };
  };
  quickView: {
    specsHeading: string;
    colorwayHeading: string;
    sizeHeading: string;
    buyNowCod: string;
    angleStudio: string;
    angleMacro: string;
  };
  whatsappFab: {
    ariaLabel: string;
    tooltip: string;
  };
  footer: {
    tagline: string;
    dispatchHub: string;
    quickLinks: string;
    codPolicyTitle: string;
    codPolicyBody: string;
    rights: string;
  };
}

export const TRANSLATIONS: Record<Locale, TranslationDictionary> = {
  en: {
    localeLabel: 'English',
    localeShort: 'EN',
    dir: 'ltr',
    nav: {
      drops: 'Drops',
      techwear: 'Techwear',
      explodedSpec: 'Exploded Spec',
      fitBundles: 'Fit Bundles',
      wilayas: '58 Wilayas',
      cartAria: 'Open shopping bag',
      openMenuAria: 'Open navigation menu',
      closeMenuAria: 'Close navigation menu',
      switchLocaleAria: 'Switch storefront language',
    },
    hero: {
      trustPill: 'AUTHENTIC CABA & TECHWEAR // CASH ON DELIVERY',
      headlineLine1: 'ENGINEERED FOR THE STREET.',
      headlineAccent: 'DELIVERED ACROSS 58 WILAYAS.',
      headlineLine2: 'ALGERIAN VAULT // DROP 04',
      subcopy:
        'Verified European Caba Nike Air Max Plus (TN), double-sided Spacer Tech Fleece sets, and 3-layer stormproof tactical gear. Pay in DZD at your door or Stop-Desk after inspection.',
      primaryCta: 'EXPLORE THE VAULT',
      secondaryCta: 'BUILD YOUR FULL FIT',
      scrollCue: 'SCROLL',
      featuredCallout: 'FLAGSHIP CABA DROP // TUNED AIR',
      inspectDropCta: 'INSPECT SPEC',
      dispatchBadge: 'ALGIERS HUB // 24–48H DISPATCH',
    },
    kpi: {
      wilayasLabel: 'Wilayas Covered',
      wilayasSub: '01 Adrar to 58 El Meniaa via Yalidine & ZR',
      fitsLabel: 'Fits Delivered',
      fitsSub: 'Verified drops shipped across Algeria',
      legitLabel: 'Legit Check Guarantee',
      legitSub: 'Inspect box, SKU & tags before paying COD',
    },
    marquee: [
      'NIKE TN AIR MAX PLUS',
      'NIKE TECH FLEECE',
      '3L HARDSHELLS',
      'ALGIERS',
      'ORAN',
      'CONSTANTINE',
      'SETIF',
      'ANNABA',
      '58 WILAYAS COD',
    ],
    vault: {
      eyebrow: 'VAULT INVENTORY // 2026',
      title: 'TACTICAL DROP CATALOG',
      subtitle:
        'Hover or tap Quick-Size on any frame to deploy the ripstop pocket selector, or hit Spec Flip to inspect the technical passport.',
      tabs: {
        all: 'All Vault',
        tn: 'Nike TN',
        nikeTech: 'Nike Tech',
        techwear: 'Techwear',
        gear: 'Gear',
      },
      sortLabel: 'Sort Vault',
      sortOptions: {
        featured: 'Featured',
        priceAsc: 'Price: Low to High',
        priceDesc: 'Price: High to Low',
      },
      showingCount: 'ACTIVE UNITS',
      status: {
        'in-stock': 'IN STOCK',
        limited: 'LIMITED',
        'pre-order': 'PRE-ORDER',
      },
      card: {
        pocketToggle: 'Specs / Quick-Size',
        pocketClose: 'Close Flap',
        selectSize: 'SELECT SIZE',
        addToBag: 'ADD TO BAG',
        added: 'ADDED TO BAG',
        specFlip: 'SPEC FLIP',
        flipBack: 'FRONT VIEW',
        quickView: 'QUICK VIEW',
        passportTitle: 'TECHNICAL PASSPORT',
        fitGuideLabel: 'FIT & SIZING',
        legitCodeLabel: 'LEGIT-CHECK ID',
        codEstLabel: '58-WILAYA COD',
      },
    },
    exploded: {
      eyebrow: 'CAD TELEMETRY // LAYER DECONSTRUCTION',
      title: 'ANATOMY OF THE FIT',
      subtitle:
        'Scrub the schematic slider or scroll through the blueprint to separate structural layers, Tuned Air chambers, and 3L storm membranes.',
      specimenTn: 'Nike TN Air Max Plus',
      specimenShell: 'VECTR 3L Stormproof Shell',
      sliderLabel: 'EXPLODE SEPARATION',
      assembled: '0% ASSEMBLED',
      explodedState: '100% EXPLODED',
      presetAssembled: 'Assembled',
      presetHalf: '50% Split',
      presetFull: 'Full Explode',
      shopSpecimen: 'OPEN SPECIMEN IN VAULT',
      mobileAccordionHint: 'Tap each structural layer below to inspect technical telemetry.',
    },
    bundles: {
      eyebrow: 'FULL-FIT DROP PASSES',
      title: 'TEAR-AWAY BUNDLE TICKETS',
      subtitle:
        'Select your exact EU & apparel sizes on any pass, then detach the perforated stub to lock instant DZD bundle savings.',
      mostClaimed: 'FEATURED VOLT PASS // MOST CLAIMED',
      includedGear: 'INCLUDED VAULT PIECES',
      retailLabel: 'SEPARATE RETAIL',
      savePrefix: 'SAVE',
      bundlePriceLabel: 'FULL-FIT PASS PRICE',
      claimCta: 'CLAIM PASS — ADD BUNDLE',
      claimedToast: 'PASS DETACHED — ADDED TO BAG',
      sizeForLabel: 'Size',
    },
    wilayaSection: {
      eyebrow: 'NATIONAL COD DISPATCH // 01 → 58',
      title: '58 WILAYAS CASH ON DELIVERY',
      subtitle:
        'Live Yalidine & ZR Express tariff calculator. Zero advance bank card required — pay cash in DZD upon delivery.',
      selectWilayaLabel: 'CHECK YOUR WILAYA TARIFF',
      stopDeskTitle: 'Stop-Desk Yalidine / ZR',
      stopDeskDesc: 'Pick up at your nearest bureau at your convenience.',
      homeDeliveryTitle: 'Home / Doorstep Delivery',
      homeDeliveryDesc: 'Courier calls 30 min prior to doorstep handoff.',
      etaLabel: 'ESTIMATED TRANSIT',
      guarantee1Title: 'Open & Verify First',
      guarantee1Desc: 'Check stitching, Tuned Air units & EU sizing at handoff.',
      guarantee2Title: '48H Size Swap',
      guarantee2Desc: 'Easy EU / apparel size exchange across all 58 Wilayas.',
      guarantee3Title: 'Zero Prepayment',
      guarantee3Desc: '100% DZD Cash on Delivery — no CIB or Edahabia needed.',
    },
    cart: {
      title: 'VAULT BAG',
      emptyTitle: 'YOUR VAULT BAG IS EMPTY',
      emptyDesc: 'Deploy a pair of Caba TNs, a Tech Fleece set, or claim a Full-Fit Pass.',
      browseVault: 'EXPLORE DROPS',
      sizeLabel: 'SIZE',
      removeAria: 'Remove item from bag',
      decreaseAria: 'Decrease quantity',
      increaseAria: 'Increase quantity',
      promoPlaceholder: 'Promo code (e.g. DZ213)',
      promoApply: 'APPLY',
      promoApplied: 'DZ213 APPLIED (-1,000 DZD)',
      promoInvalid: 'Invalid code — try DZ213',
      promoHint: 'TAP TO APPLY CODE: DZ213 (-1,000 DZD)',
      promoRemove: 'Remove',
      subtotal: 'Subtotal',
      discount: 'Promo Discount',
      shippingNote: '58-Wilaya COD shipping calculated in next step (450–1,100 DZD).',
      checkoutCta: 'PROCEED TO COD CHECKOUT',
      clearCart: 'Clear Bag',
    },
    checkout: {
      title: '58-WILAYA COD CHECKOUT',
      subtitle: 'Pay cash in Algerian Dinars upon delivery. Instant dispatch confirmation.',
      fullNameLabel: 'Full Name',
      fullNamePlaceholder: 'e.g. Mehdi Benali',
      phoneLabel: 'Algerian Mobile (05 / 06 / 07)',
      phonePlaceholder: '0550 21 32 13',
      wilayaLabel: 'Destination Wilaya (01–58)',
      addressLabel: 'Commune / Street or Stop-Desk Center',
      addressPlaceholder: 'e.g. Bab Ezzouar / Hydra Center',
      deliveryMethodLabel: 'Delivery Mode',
      stopDeskOption: 'Stop-Desk Yalidine / ZR',
      stopDeskSub: 'Agency pickup • Fastest dispatch',
      homeOption: 'Home Delivery',
      homeSub: 'Direct courier to your address',
      summaryTitle: 'COD TELEMETRY SUMMARY',
      shippingLabel: 'Shipping',
      totalCodLabel: 'Total COD Due',
      confirmCodCta: 'CONFIRM COD ORDER',
      whatsappOrderCta: 'SEND ORDER VIA WHATSAPP',
      errors: {
        nameRequired: 'Please enter your full name for the courier label.',
        phoneInvalid: 'Enter a valid 10-digit Algerian mobile starting with 05, 06, or 07.',
        cartEmpty: 'Your bag is empty.',
      },
      receipt: {
        badge: 'DISPATCH MANIFEST LOCKED',
        title: 'COD ORDER CONFIRMED',
        subtitle: 'Our Algiers dispatch desk will call your mobile within 2 hours to confirm shipment.',
        trackingLabel: 'TRACKING ID',
        copyId: 'COPY ID',
        copied: 'COPIED',
        customerLabel: 'RECIPIENT',
        destinationLabel: 'WILAYA',
        deliveryModeLabel: 'METHOD',
        amountDueLabel: 'CASH DUE ON DELIVERY',
        whatsappFollowup: 'SEND RECEIPT TO WHATSAPP',
        doneCta: 'RETURN TO STOREFRONT',
      },
    },
    quickView: {
      specsHeading: 'TECHNICAL SPECIFICATIONS',
      colorwayHeading: 'COLORWAY',
      sizeHeading: 'SELECT SIZE',
      buyNowCod: 'INSTANT COD ORDER',
      angleStudio: '01 // STUDIO',
      angleMacro: '02 // MACRO SPEC',
    },
    whatsappFab: {
      ariaLabel: 'Chat with VECTR // 213 on WhatsApp',
      tooltip: 'WHATSAPP DESK // 58 WILAYAS',
    },
    footer: {
      tagline:
        'Algerian streetwear & tactical gear vault. Authentic Caba Nike TN drops, Spacer Tech Fleece, and 3L outerwear delivered COD across all 58 Wilayas.',
      dispatchHub: 'CENTRAL DISPATCH // ALGIERS (16) — HYDRA & BAB EZZOUAR',
      quickLinks: 'VAULT NAVIGATION',
      codPolicyTitle: '100% COD VERIFICATION PROTOCOL',
      codPolicyBody:
        'Every parcel ships sealed with a VECTR // 213 legit-check card. Inspect your order at the Yalidine / ZR Stop-Desk or courier handoff before paying in DZD.',
      rights: '© 2026 VECTR // 213 ALGERIA. ALL RIGHTS RESERVED.',
    },
  },
  fr: {
    localeLabel: 'Français',
    localeShort: 'FR',
    dir: 'ltr',
    nav: {
      drops: 'Drops',
      techwear: 'Techwear',
      explodedSpec: 'Vue Éclatée',
      fitBundles: 'Packs Fit',
      wilayas: '58 Wilayas',
      cartAria: 'Ouvrir le panier',
      openMenuAria: 'Ouvrir le menu',
      closeMenuAria: 'Fermer le menu',
      switchLocaleAria: 'Changer la langue',
    },
    hero: {
      trustPill: 'AUTHENTIQUE CABA & TECHWEAR // PAIEMENT À LA LIVRAISON',
      headlineLine1: 'CONÇU POUR LA RUE.',
      headlineAccent: 'LIVRÉ DANS LES 58 WILAYAS.',
      headlineLine2: 'VAULT ALGÉRIE // DROP 04',
      subcopy:
        'Nike Air Max Plus (TN) Caba Europe vérifiées, ensembles Nike Tech Fleece authentiques et équipement tactique 3 couches. Payez en DZD à la réception.',
      primaryCta: 'EXPLORER LE VAULT',
      secondaryCta: 'COMPOSER MON PACK',
      scrollCue: 'DÉFILER',
      featuredCallout: 'DROP CABA PHARE // TUNED AIR',
      inspectDropCta: 'VOIR FICHE TECH',
      dispatchBadge: 'HUB ALGER // EXPÉDITION 24–48H',
    },
    kpi: {
      wilayasLabel: 'Wilayas Couvertes',
      wilayasSub: 'De 01 Adrar à 58 El Meniaa via Yalidine & ZR',
      fitsLabel: 'Commandes Livrées',
      fitsSub: 'Drops authentiques expédiés partout en Algérie',
      legitLabel: 'Garantie Legit Check',
      legitSub: 'Vérifiez boîte, SKU et taille avant paiement COD',
    },
    marquee: [
      'NIKE TN AIR MAX PLUS',
      'NIKE TECH FLEECE',
      'VESTES 3L HARDSHELL',
      'ALGER',
      'ORAN',
      'CONSTANTINE',
      'SÉTIF',
      'ANNABA',
      '58 WILAYAS COD',
    ],
    vault: {
      eyebrow: 'INVENTAIRE VAULT // 2026',
      title: 'CATALOGUE TACTIQUE & DROPS',
      subtitle:
        'Survolez ou touchez Taille Rapide pour déployer la poche ripstop, ou cliquez sur Spec Flip pour lire le passeport technique.',
      tabs: {
        all: 'Tout le Vault',
        tn: 'Nike TN',
        nikeTech: 'Nike Tech',
        techwear: 'Techwear',
        gear: 'Équipement',
      },
      sortLabel: 'Trier',
      sortOptions: {
        featured: 'En vedette',
        priceAsc: 'Prix : Croissant',
        priceDesc: 'Prix : Décroissant',
      },
      showingCount: 'PIÈCES ACTIVES',
      status: {
        'in-stock': 'EN STOCK',
        limited: 'LIMITÉ',
        'pre-order': 'PRÉCOMMANDE',
      },
      card: {
        pocketToggle: 'Specs / Taille Rapide',
        pocketClose: 'Fermer',
        selectSize: 'CHOISIR LA TAILLE',
        addToBag: 'AJOUTER AU PANIER',
        added: 'AJOUTÉ AU PANIER',
        specFlip: 'SPEC FLIP',
        flipBack: 'FACE AVANT',
        quickView: 'APERÇU RAPIDE',
        passportTitle: 'PASSEPORT TECHNIQUE',
        fitGuideLabel: 'COUPE & TAILLE',
        legitCodeLabel: 'CODE LEGIT-CHECK',
        codEstLabel: 'LIVRAISON 58 WILAYAS',
      },
    },
    exploded: {
      eyebrow: 'TÉLÉMÉTRIE CAD // DÉCONSTRUCTION',
      title: 'ANATOMIE DU FIT',
      subtitle:
        'Faites glisser le curseur ou défilez pour séparer les couches structurelles, les capsules Tuned Air et la membrane 3L.',
      specimenTn: 'Nike TN Air Max Plus',
      specimenShell: 'Veste VECTR 3L Anti-Tempête',
      sliderLabel: 'SÉPARATION DES COUCHES',
      assembled: '0% ASSEMBLÉ',
      explodedState: '100% ÉCLATÉ',
      presetAssembled: 'Assemblé',
      presetHalf: '50% Semi',
      presetFull: '100% Éclaté',
      shopSpecimen: 'VOIR CETTE PIÈCE',
      mobileAccordionHint: 'Touchez chaque couche ci-dessous pour inspecter ses spécifications.',
    },
    bundles: {
      eyebrow: 'PASS FULL-FIT',
      title: 'TICKETS PACKS DÉTACHABLES',
      subtitle:
        'Sélectionnez vos tailles sur le pass puis détachez le talon perforé pour débloquer la remise immédiate en DZD.',
      mostClaimed: 'PASS VOLT VEDETTE // LE PLUS CHOISI',
      includedGear: 'PIÈCES INCLUSES DANS LE PACK',
      retailLabel: 'PRIX SÉPARÉ',
      savePrefix: 'ÉCONOMISEZ',
      bundlePriceLabel: 'PRIX DU PACK FULL-FIT',
      claimCta: 'DÉTACHER LE PASS — AJOUTER',
      claimedToast: 'PASS DÉTACHÉ — PACK AJOUTÉ',
      sizeForLabel: 'Taille',
    },
    wilayaSection: {
      eyebrow: 'RÉSEAU NATIONAL COD // 01 → 58',
      title: 'LIVRAISON 58 WILAYAS — PAIEMENT À LA RÉCEPTION',
      subtitle:
        'Simulateur de tarifs Yalidine & ZR Express en direct. Aucun prépaiement requis — payez en espèces (DZD) à la livraison.',
      selectWilayaLabel: 'VÉRIFIER LE TARIF DE VOTRE WILAYA',
      stopDeskTitle: 'Stop-Desk Yalidine / ZR',
      stopDeskDesc: 'Retrait rapide au bureau relais de votre wilaya.',
      homeDeliveryTitle: 'Livraison à Domicile',
      homeDeliveryDesc: 'Appel du livreur 30 min avant remise en main propre.',
      etaLabel: 'DÉLAI ESTIMÉ',
      guarantee1Title: 'Vérification à l’Ouverture',
      guarantee1Desc: 'Contrôlez finitions, bulles Tuned Air et pointure EU.',
      guarantee2Title: 'Échange Taille 48H',
      guarantee2Desc: 'Échange rapide de pointure ou taille dans les 58 wilayas.',
      guarantee3Title: 'Zéro Avance Bancaire',
      guarantee3Desc: '100% Cash on Delivery en DZD sans carte bancaire.',
    },
    cart: {
      title: 'PANIER VAULT',
      emptyTitle: 'VOTRE PANIER EST VIDE',
      emptyDesc: 'Ajoutez une paire de TN Caba, un ensemble Tech Fleece ou un Pass Full-Fit.',
      browseVault: 'VOIR LES DROPS',
      sizeLabel: 'TAILLE',
      removeAria: 'Retirer du panier',
      decreaseAria: 'Diminuer la quantité',
      increaseAria: 'Augmenter la quantité',
      promoPlaceholder: 'Code promo (ex: DZ213)',
      promoApply: 'APPLIQUER',
      promoApplied: 'DZ213 ACTIVÉ (-1,000 DZD)',
      promoInvalid: 'Code invalide — essayez DZ213',
      promoHint: 'CLIQUER POUR APPLIQUER : DZ213 (-1,000 DZD)',
      promoRemove: 'Retirer',
      subtotal: 'Sous-total',
      discount: 'Remise Promo',
      shippingNote: 'Tarif livraison 58 Wilayas calculé à l’étape suivante (450–1,100 DZD).',
      checkoutCta: 'COMMANDER (PAIEMENT À LA LIVRAISON)',
      clearCart: 'Vider',
    },
    checkout: {
      title: 'COMMANDE COD — 58 WILAYAS',
      subtitle: 'Paiement en espèces (DZD) à la réception. Confirmation téléphonique rapide.',
      fullNameLabel: 'Nom et Prénom',
      fullNamePlaceholder: 'ex: Mehdi Benali',
      phoneLabel: 'Téléphone Algérie (05 / 06 / 07)',
      phonePlaceholder: '0550 21 32 13',
      wilayaLabel: 'Wilaya de Livraison (01–58)',
      addressLabel: 'Commune / Adresse ou Bureau Stop-Desk',
      addressPlaceholder: 'ex: Bab Ezzouar / Bureau Yalidine Hydra',
      deliveryMethodLabel: 'Mode de Livraison',
      stopDeskOption: 'Stop-Desk Yalidine / ZR',
      stopDeskSub: 'Retrait en agence • Tarif réduit',
      homeOption: 'Livraison à Domicile',
      homeSub: 'Livreur directement à votre adresse',
      summaryTitle: 'RÉCAPITULATIF COD (DZD)',
      shippingLabel: 'Livraison',
      totalCodLabel: 'Total à Payer (COD)',
      confirmCodCta: 'CONFIRMER LA COMMANDE COD',
      whatsappOrderCta: 'ENVOYER VIA WHATSAPP',
      errors: {
        nameRequired: 'Veuillez saisir votre nom complet pour le bordereau.',
        phoneInvalid: 'Numéro mobile algérien invalide (10 chiffres débutant par 05, 06 ou 07).',
        cartEmpty: 'Votre panier est vide.',
      },
      receipt: {
        badge: 'BORDEREAU D’EXPÉDITION CRÉÉ',
        title: 'COMMANDE COD CONFIRMÉE',
        subtitle: 'Notre équipe d’Alger vous appellera sous 2 heures pour valider l’envoi.',
        trackingLabel: 'N° DE SUIVI',
        copyId: 'COPIER',
        copied: 'COPIÉ',
        customerLabel: 'DESTINATAIRE',
        destinationLabel: 'WILAYA',
        deliveryModeLabel: 'LIVRAISON',
        amountDueLabel: 'MONTANT COD À LA RÉCEPTION',
        whatsappFollowup: 'ENVOYER LE REÇU SUR WHATSAPP',
        doneCta: 'RETOUR À LA BOUTIQUE',
      },
    },
    quickView: {
      specsHeading: 'SPÉCIFICATIONS TECHNIQUES',
      colorwayHeading: 'COLORIS',
      sizeHeading: 'SÉLECTIONNER LA TAILLE',
      buyNowCod: 'ACHAT COD IMMÉDIAT',
      angleStudio: '01 // STUDIO',
      angleMacro: '02 // MACRO SPEC',
    },
    whatsappFab: {
      ariaLabel: 'Contacter VECTR // 213 sur WhatsApp',
      tooltip: 'SERVICE WHATSAPP // 58 WILAYAS',
    },
    footer: {
      tagline:
        'Vault algérien de streetwear tactique. Drops Nike TN Caba authentiques, Tech Fleece et vestes 3L livrés avec paiement à la livraison dans les 58 Wilayas.',
      dispatchHub: 'HUB CENTRAL // ALGER (16) — HYDRA & BAB EZZOUAR',
      quickLinks: 'NAVIGATION VAULT',
      codPolicyTitle: 'PROTOCOLE DE VÉRIFICATION COD 100%',
      codPolicyBody:
        'Chaque colis est scellé avec sa carte d’authenticité VECTR // 213. Vérifiez votre commande au Stop-Desk Yalidine / ZR ou avec le livreur avant paiement.',
      rights: '© 2026 VECTR // 213 ALGÉRIE. TOUS DROITS RÉSERVÉS.',
    },
  },
  ar: {
    localeLabel: 'العربية',
    localeShort: 'AR',
    dir: 'rtl',
    nav: {
      drops: 'الإصدارات',
      techwear: 'تيك وير',
      explodedSpec: 'التشريح التقني',
      fitBundles: 'باقات الأطقم',
      wilayas: '58 ولاية',
      cartAria: 'فتح حقيبة التسوق',
      openMenuAria: 'فتح القائمة',
      closeMenuAria: 'إغلاق القائمة',
      switchLocaleAria: 'تغيير لغة المتجر',
    },
    hero: {
      trustPill: 'كابا أصلي وتيك وير تكتيكي // الدفع عند الاستلام',
      headlineLine1: 'مصممة لشوارع الجزائر.',
      headlineAccent: 'توصيل سريع إلى 58 ولاية.',
      headlineLine2: 'خزنة الإصدارات // DROP 04',
      subcopy:
        'أحذية نايكي إير ماكس بلس (TN) كابا أصلية، أطقم نايكي تيك فليس الأصلية، وملابس تكتيكية مقاومة للعواصف بثلاث طبقات. ادفع بالدينار الجزائري بعد معاينة طلبك.',
      primaryCta: 'استكشف الخزنة',
      secondaryCta: 'كوّن طقمك الكامل',
      scrollCue: 'مرّر للأسفل',
      featuredCallout: 'إصدار الكابا الأبرز // TUNED AIR',
      inspectDropCta: 'فحص المواصفات',
      dispatchBadge: 'مركز الجزائر العاصمة // شحن 24–48 ساعة',
    },
    kpi: {
      wilayasLabel: 'ولاية مشمولة بالتوصيل',
      wilayasSub: 'من 01 أدرار إلى 58 المنيعة عبر ياليدين و ZR',
      fitsLabel: 'طقم تم تسليمه',
      fitsSub: 'إصدارات موثقة شُحنت عبر كامل التراب الوطني',
      legitLabel: 'ضمان الأصالة والفحص',
      legitSub: 'افحص العلبة والمقاس والجودة قبل الدفع عند الاستلام',
    },
    marquee: [
      'نايكي TN إير ماكس بلس',
      'نايكي تيك فليس الأصلي',
      'جاكيتات 3L مقاومة للمطر',
      'الجزائر العاصمة',
      'وهران',
      'قسنطينة',
      'سطيف',
      'عنابة',
      'الدفع عند الاستلام 58 ولاية',
    ],
    vault: {
      eyebrow: 'مخزون الخزنة // 2026',
      title: 'كتالوج الإصدارات التكتيكية',
      subtitle:
        'مرّر المؤشر أو اضغط على اختيار المقاس السريع لفتح الجيب التكتيكي، أو اضغط قلب البطاقة لقراءة جواز المواصفات.',
      tabs: {
        all: 'كل الخزنة',
        tn: 'نايكي TN',
        nikeTech: 'نايكي تيك',
        techwear: 'تيك وير',
        gear: 'معدات',
      },
      sortLabel: 'ترتيب حسب',
      sortOptions: {
        featured: 'الأبرز',
        priceAsc: 'السعر: من الأقل للأعلى',
        priceDesc: 'السعر: من الأعلى للأقل',
      },
      showingCount: 'قطعة متوفرة',
      status: {
        'in-stock': 'متوفر',
        limited: 'كمية محدودة',
        'pre-order': 'طلب مسبق',
      },
      card: {
        pocketToggle: 'المقاس السريع / المواصفات',
        pocketClose: 'إغلاق الجيب',
        selectSize: 'اختر المقاس',
        addToBag: 'أضف إلى الحقيبة',
        added: 'تمت الإضافة',
        specFlip: 'قلب للمواصفات',
        flipBack: 'الواجهة الأمامية',
        quickView: 'معاينة سريعة',
        passportTitle: 'الجواز التقني للقطعة',
        fitGuideLabel: 'دليل المقاس والقصة',
        legitCodeLabel: 'رمز التوثيق الأصلي',
        codEstLabel: 'توصيل 58 ولاية',
      },
    },
    exploded: {
      eyebrow: 'مخطط هندسي // تفكيك الطبقات',
      title: 'التشريح الهندسي للطقم',
      subtitle:
        'حرّك شريط التفكيك أو مرّر الصفحة لفصل الطبقات الهيكلية وكبسولات هواء Tuned Air وأغشية العزل الثلاثية.',
      specimenTn: 'حذاء Nike TN Air Max Plus',
      specimenShell: 'جاكيت VECTR 3L المقاوم للعواصف',
      sliderLabel: 'نسبة تفكيك الطبقات',
      assembled: '0% مجمّع',
      explodedState: '100% مفكّك بالكامل',
      presetAssembled: 'مجمّع',
      presetHalf: '50% نصف تفكيك',
      presetFull: 'تفكيك كامل',
      shopSpecimen: 'معاينة القطعة في المتجر',
      mobileAccordionHint: 'اضغط على أي طبقة هيكلية أدناه لعرض تفاصيلها الهندسية.',
    },
    bundles: {
      eyebrow: 'تذاكر الأطقم الكاملة',
      title: 'باقات التوفير القابلة للقطع',
      subtitle:
        'حدّد مقاساتك لكل قطعة داخل التذكرة ثم اقطع الكوبون المثقّب للحصول على تخفيض الطقم الفوري بالدينار.',
      mostClaimed: 'التذكرة الفسفورية الأبرز // الأكثر طلباً',
      includedGear: 'القطع المشمولة في التذكرة',
      retailLabel: 'السعر المنفرد',
      savePrefix: 'وفّر',
      bundlePriceLabel: 'سعر باقة الطقم الكامل',
      claimCta: 'اقطع التذكرة — أضف الباقة',
      claimedToast: 'تم قطع التذكرة وإضافة الباقة',
      sizeForLabel: 'المقاس',
    },
    wilayaSection: {
      eyebrow: 'شبكة التوصيل الوطنية // 01 ← 58',
      title: 'الدفع عند الاستلام في جميع الـ 58 ولاية',
      subtitle:
        'حاسبة أسعار التوصيل الفورية عبر مكاتب ياليدين و ZR Express. بدون أي دفع مسبق — ادفع نقداً بالدينار عند الاستلام.',
      selectWilayaLabel: 'تحقق من تسعيرة التوصيل لولايتك',
      stopDeskTitle: 'استلام من المكتب (Stop-Desk Yalidine / ZR)',
      stopDeskDesc: 'استلم طردك من أقرب مكتب توصيل في ولايتك بأقل تكلفة.',
      homeDeliveryTitle: 'توصيل إلى باب المنزل',
      homeDeliveryDesc: 'يتصل بك المندوب قبل 30 دقيقة من الوصول إلى عنوانك.',
      etaLabel: 'مدة التوصيل المتوقعة',
      guarantee1Title: 'معاينة الطرد عند الاستلام',
      guarantee1Desc: 'تأكد من الجودة، كبسولات Tuned Air، والمقاس الأوروبي.',
      guarantee2Title: 'تبديل المقاس خلال 48 ساعة',
      guarantee2Desc: 'إمكانية استبدال المقاس بسهولة عبر كافة الولايات الـ 58.',
      guarantee3Title: 'بدون بطاقة بنكية',
      guarantee3Desc: 'دفع نقدي 100% بالدينار الجزائري عند استلام الطرد.',
    },
    cart: {
      title: 'حقيبة الخزنة',
      emptyTitle: 'حقيبة التسوق فارغة حالياً',
      emptyDesc: 'أضف حذاء TN كابا أصلي، طقم تيك فليس، أو اقطع تذكرة طقم كامل.',
      browseVault: 'تصفح الإصدارات',
      sizeLabel: 'المقاس',
      removeAria: 'حذف القطعة من الحقيبة',
      decreaseAria: 'إنقاص الكمية',
      increaseAria: 'زيادة الكمية',
      promoPlaceholder: 'كود الخصم (مثال: DZ213)',
      promoApply: 'تطبيق',
      promoApplied: 'تم تفعيل كود DZ213 (-1,000 دج)',
      promoInvalid: 'الكود غير صالح — جرّب DZ213',
      promoHint: 'اضغط لتفعيل الكود: DZ213 (خصم 1,000 DZD)',
      promoRemove: 'إزالة',
      subtotal: 'المجموع الفرعي',
      discount: 'قيمة الخصم',
      shippingNote: 'تُحسب تسعيرة شحن الولاية في الخطوة التالية (450–1,100 DZD).',
      checkoutCta: 'إتمام الطلب (الدفع عند الاستلام)',
      clearCart: 'إفراغ الحقيبة',
    },
    checkout: {
      title: 'تأكيد طلب الدفع عند الاستلام — 58 ولاية',
      subtitle: 'الدفع نقداً بالدينار الجزائري عند استلام الطرد. تأكيد هاتفي سريع.',
      fullNameLabel: 'الاسم واللقب الكامل',
      fullNamePlaceholder: 'مثال: مهدي بن علي',
      phoneLabel: 'رقم الهاتف الجزائري (05 / 06 / 07)',
      phonePlaceholder: '0550 21 32 13',
      wilayaLabel: 'ولاية التوصيل (01–58)',
      addressLabel: 'البلدية / الحي أو مكتب الاستلام Stop-Desk',
      addressPlaceholder: 'مثال: باب الزوار / مكتب ياليدين حيدرة',
      deliveryMethodLabel: 'طريقة التوصيل',
      stopDeskOption: 'مكتب التوصيل Stop-Desk Yalidine / ZR',
      stopDeskSub: 'استلام من الوكالة • أسرع وأوفر تسعيرة',
      homeOption: 'توصيل إلى باب المنزل',
      homeSub: 'مندوب التوصيل مباشرة إلى عنوانك',
      summaryTitle: 'ملخص فاتورة الدفع عند الاستلام',
      shippingLabel: 'تكلفة التوصيل',
      totalCodLabel: 'المبلغ الإجمالي عند الاستلام',
      confirmCodCta: 'تأكيد الطلب (الدفع عند الاستلام)',
      whatsappOrderCta: 'إرسال الطلب عبر واتساب',
      errors: {
        nameRequired: 'يرجى إدخال الاسم واللقب الكامل لوصل الشحن.',
        phoneInvalid: 'يرجى إدخال رقم هاتف جزائري صحيح من 10 أرقام يبدأ بـ 05 أو 06 أو 07.',
        cartEmpty: 'حقيبة التسوق فارغة.',
      },
      receipt: {
        badge: 'تم تسجيل بيان الشحن بنجاح',
        title: 'تم تأكيد طلبك بنجاح',
        subtitle: 'سيتصل بك مكتب الشحن من الجزائر العاصمة خلال ساعتين لتأكيد الإرسال.',
        trackingLabel: 'رقم التتبع',
        copyId: 'نسخ الرقم',
        copied: 'تم النسخ',
        customerLabel: 'المستلم',
        destinationLabel: 'الولاية',
        deliveryModeLabel: 'نوع التوصيل',
        amountDueLabel: 'المبلغ المستحق عند الاستلام',
        whatsappFollowup: 'إرسال الوصل عبر واتساب',
        doneCta: 'العودة إلى المتجر',
      },
    },
    quickView: {
      specsHeading: 'المواصفات التقنية',
      colorwayHeading: 'اللون والإصدار',
      sizeHeading: 'اختر المقاس',
      buyNowCod: 'طلب فوري (الدفع عند الاستلام)',
      angleStudio: '01 // استوديو',
      angleMacro: '02 // تفصيل تقني',
    },
    whatsappFab: {
      ariaLabel: 'تواصل مع VECTR // 213 عبر واتساب',
      tooltip: 'مكتب واتساب // 58 ولاية',
    },
    footer: {
      tagline:
        'الخزنة الجزائرية لإصدارات نايكي TN الأصلية، أطقم نايكي تيك فليس، والملابس التكتيكية المقاومة للعواصف مع الدفع عند الاستلام عبر 58 ولاية.',
      dispatchHub: 'مركز الشحن الرئيسي // الجزائر العاصمة (16) — حيدرة وباب الزوار',
      quickLinks: 'أقسام الخزنة',
      codPolicyTitle: 'بروتوكول ضمان المعاينة والدفع عند الاستلام',
      codPolicyBody:
        'يُشحن كل طرد مغلقاً ببطاقة توثيق VECTR // 213. عاين طلبك في مكتب ياليدين / ZR أو مع المندوب قبل الدفع بالدينار.',
      rights: '© 2026 VECTR // 213 الجزائر. جميع الحقوق محفوظة.',
    },
  },
};
