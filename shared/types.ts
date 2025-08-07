export interface Country {
  code: string;
  name: string;
  flag: string;
  subtext: string;
  hoverColor: string;
}

export interface Language {
  code: 'fa' | 'en';
  name: string;
  direction: 'rtl' | 'ltr';
}

export interface Content {
  logoSubtext: string;
  homeLink: string;
  servicesLink: string;
  contactLink: string;
  langText: string;
  mainHeading: string;
  heroDescription: string;
  germanySubtext: string;
  italySubtext: string;
  canadaSubtext: string;
  ukSubtext: string;
  australiaSubtext: string;
  otherBtnText: string;
  feature1Title: string;
  feature1Desc: string;
  feature2Title: string;
  feature2Desc: string;
  feature3Title: string;
  feature3Desc: string;
  termsLink: string;
  privacyLink: string;
  aboutLink: string;
  blogLink: string;
  copyrightText: string;
  countries: {
    germany: { name: string };
    italy: { name: string };
    canada: { name: string };
    uk: { name: string };
    australia: { name: string };
  };
}
