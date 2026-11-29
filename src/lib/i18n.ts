// No astro:* imports here, so plain `node --test` can load this file.

export type Locale = 'en' | 'fi';
export const DEFAULT_LOCALE: Locale = 'en';

export const ui = {
  en: {
    hero: 'Apps for iPhone, iPad, Mac and Garmin watches',
    comingSoon: 'Coming soon',
    beta: 'Open beta',
    closedBeta: 'Closed beta',
    joinBeta: 'Join the beta on TestFlight',
    betaNote: 'Free test version for iPhone and iPad. Install TestFlight from the App Store, then open the link on your device.',
    onAppStore: 'On the App Store',
    onConnectIq: 'On Connect IQ Store',
    support: 'Support',
    guide: 'Guide',
    contents: 'Contents',
    privacy: 'Privacy',
    privacyPolicy: 'Privacy policy',
    contact: 'Contact',
    contactText: 'Questions or feedback? Send an email and you will get a reply in English or Finnish.',
    faq: 'Frequently asked questions',
    lastUpdated: 'Last updated',
    notFoundTitle: 'Page not found',
    backHome: 'Back to the home page',
    apps: 'Apps',
    allApps: 'All apps',
    featured: 'Featured',
    featuredApps: 'Featured apps',
    learnMore: 'Learn more',
    pauseRotation: 'Pause',
    playRotation: 'Play',
    about: 'About',
    language: 'Language',
    skipToContent: 'Skip to content',
    sitePrivacy: 'Site privacy',
    screenshots: 'Screenshots',
    downloadOnAppStore: 'Download on the App Store',
    downloadOnConnectIq: 'Get it on Connect IQ Store',
    supportSubject: 'support',
  },
  fi: {
    hero: 'Sovelluksia iPhonelle, iPadille, Macille ja Garmin-kelloihin',
    comingSoon: 'Tulossa',
    beta: 'Avoin beta',
    closedBeta: 'Suljettu beta',
    joinBeta: 'Liity beta-testiin TestFlightissa',
    betaNote: 'Ilmainen testiversio iPhonelle ja iPadille. Asenna ensin TestFlight App Storesta ja avaa linkki laitteellasi.',
    onAppStore: 'App Storessa',
    onConnectIq: 'Connect IQ -kaupassa',
    support: 'Tuki',
    guide: 'Ohje',
    contents: 'Sisältö',
    privacy: 'Tietosuoja',
    privacyPolicy: 'Tietosuojaseloste',
    contact: 'Yhteystiedot',
    contactText: 'Kysyttävää tai palautetta? Lähetä sähköpostia, vastaan suomeksi tai englanniksi.',
    faq: 'Usein kysyttyä',
    lastUpdated: 'Päivitetty',
    notFoundTitle: 'Sivua ei löytynyt',
    backHome: 'Takaisin etusivulle',
    apps: 'Sovellukset',
    allApps: 'Kaikki sovellukset',
    featured: 'Esittelyssä',
    featuredApps: 'Esittelyssä olevat sovellukset',
    learnMore: 'Lue lisää',
    pauseRotation: 'Pysäytä',
    playRotation: 'Jatka',
    about: 'Tietoa',
    language: 'Kieli',
    skipToContent: 'Siirry sisältöön',
    sitePrivacy: 'Sivuston tietosuoja',
    screenshots: 'Kuvakaappaukset',
    downloadOnAppStore: 'Lataa App Storesta',
    downloadOnConnectIq: 'Lataa Connect IQ -kaupasta',
    supportSubject: 'tuki',
  },
} as const satisfies Record<Locale, Record<string, string>>;

export type UiKey = keyof (typeof ui)['en'];

export function t(locale: Locale, key: UiKey): string {
  return ui[locale][key];
}

/** Adds the locale prefix to a locale-less path ('/cadence/' → '/fi/cadence/'). */
export function localizedPath(locale: Locale, path: string): string {
  return locale === DEFAULT_LOCALE ? path : `/${locale}${path}`;
}

/** Strips the locale prefix from a full path ('/fi/cadence/' → '/cadence/'). */
export function stripLocale(path: string): string {
  if (path === '/fi' || path === '/fi/') return '/';
  return path.startsWith('/fi/') ? path.slice(3) : path;
}

/** The same page in the target locale. Pages outside the localized tree (404) go to that locale's home. */
export function counterpartPath(path: string, target: Locale): string {
  if (path.endsWith('.html')) return localizedPath(target, '/');
  return localizedPath(target, stripLocale(path));
}
