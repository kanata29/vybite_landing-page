export type Language = 'en' | 'id';

export type CravingTabKey = 'All' | 'Burgers' | 'Noodles' | 'Cafe' | 'Dessert';

export type SpotCategoryKey = 'Burgers' | 'Noodles' | 'Cafe' | 'Street Food' | 'Dessert';

export type ProblemIconName = 'clock' | 'compass' | 'wallet' | 'message';

export type FeatureTone = 'yellow' | 'charcoal' | 'white' | 'cream' | 'orange';

export interface LocalizedSpot {
  id: string;
  name: string;
  categoryKey: SpotCategoryKey;
  categoryLabel: string;
  area: string;
  priceLabel: string;
  rating: number;
  reviewCount: number;
  distance: string;
  image: string;
  imageAlt: string;
  shortNote: string;
  dealText: string;
  communityTip: string;
  authorName: string;
  hours: string;
}

export interface SiteCopy {
  nav: {
    links: {label: string; href: string}[];
    cta: string;
    openMenuAria: string;
    closeMenuAria: string;
    langToggleAria: string;
  };
  hero: {
    tagline: string;
    titleBefore: string;
    titleHighlight: string;
    titleAfter: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    metaLine: string;
  };
  phone: {
    nearby: string;
    searchPlaceholder: string;
    tabs: {key: CravingTabKey; label: string}[];
    dealPrefix: string;
    viewSpot: string;
    stickerSmash: string;
    stickerCafe: string;
    stickerDealsTitle: string;
    stickerDealsSub: string;
    saveAria: string;
    removeSaveAria: string;
  };
  ticker: string[];
  problem: {
    kicker: string;
    headline: string;
    sideNote: string;
    items: {
      number: string;
      title: string;
      description: string;
      mood: string;
      bgClass: string;
      iconName: ProblemIconName;
    }[];
  };
  solution: {
    kicker: string;
    titleBefore: string;
    titleHighlight: string;
    titleAfter: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    pillars: {
      title: string;
      detail: string;
    }[];
  };
  features: {
    kicker: string;
    headline: string;
    sideNote: string;
    moodLabel: string;
    moodValue: string;
    budgetLabel: string;
    budgetValue: string;
    distanceLabel: string;
    distanceValue: string;
    reviewQuote: string;
    items: {
      id: string;
      index: string;
      title: string;
      description: string;
      highlight: string;
      image?: string;
      imageAlt?: string;
      span: string;
      tone: FeatureTone;
    }[];
  };
  howItWorks: {
    kicker: string;
    headline: string;
    subtitle: string;
    stepPrefix: string;
    steps: {
      step: string;
      title: string;
      description: string;
      accent: string;
      image: string;
      imageAlt: string;
    }[];
  };
  why: {
    kicker: string;
    headline: string;
    imageAlt: string;
    imageCaptionTitle: string;
    imageCaptionSub: string;
    cta: string;
    points: {
      title: string;
      detail: string;
    }[];
  };
  cta: {
    kicker: string;
    headline: string;
    subtitle: string;
    primaryBtn: string;
    secondaryBtn: string;
  };
  footer: {
    tagline: string;
    description: string;
    exploreHeading: string;
    connectHeading: string;
    email: string;
    location: string;
    copyright: string;
  };
  getStartedModal: {
    closeAria: string;
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    vibeLabel: string;
    vibes: string[];
    errorName: string;
    errorEmail: string;
    submitBtn: string;
    visitPrototype: string;
    successTitle: string;
    successPrefix: string;
    successMiddle: string;
    successSuffix: string;
    openPrototypeBtn: string;
    backBtn: string;
  };
  spotModal: {
    closeAria: string;
    reviewsLabel: string;
    avgLabel: string;
    perPerson: string;
    dealHeading: string;
    tipPrefix: string;
    saveSpot: string;
    savedSpot: string;
    tryBtn: string;
  };
  spots: LocalizedSpot[];
}
