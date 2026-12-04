/**
 * Tier-1 interface translation (owner instruction, 2026-12-04:
 * "Maybe include translate options").
 *
 * Two tiers, kept visibly distinct:
 * - TIER 1 (this file): OUR interface chrome — nav, buttons, search
 *   furniture, facts-strip labels, footer, privacy notice — translated
 *   in a curated dictionary, stored in the repo, applied on-device
 *   from localStorage. No network, no third-party code.
 * - TIER 2 (components/language.tsx TranslateLinks): guide CONTENT is
 *   never presented as translated by us. Pages link out to a machine
 *   translation in a new tab, with a plain disclaimer that the English
 *   version is the checked one. (Adaugo's backlog listed machine-
 *   translated "verified" editions under NOT-to-build; this design
 *   respects why — accuracy risk on official instructions.)
 *
 * Languages: English (default, authoritative) + Yorùbá, Hausa, Igbo.
 * Pidgin is NOT a site language (owner ruling 2026-12-04: the site's
 * voice is plain English; translations are visitor-chosen languages).
 *
 * Accuracy note (Yewande): the Yorùbá/Hausa/Igbo strings below were
 * drafted by the crew (Temi) and reviewed in-house for tone and plain
 * meaning. They have NOT yet had a native-speaker human sign-off —
 * see docs/TRANSLATION_2026-12-04.md. Strings are kept short and
 * simple deliberately to reduce error risk.
 */
export type Locale = "en" | "yo" | "ha" | "ig";
export const LOCALES: { code: Locale; label: string; htmlLang: string }[] = [
  { code: "en", label: "English", htmlLang: "en" },
  { code: "yo", label: "Yorùbá", htmlLang: "yo" },
  { code: "ha", label: "Hausa", htmlLang: "ha" },
  { code: "ig", label: "Igbo", htmlLang: "ig" },
];
export const LOCALE_STORAGE_KEY = "howdoi-lang";
export const isLocale = (v: unknown): v is Locale => v === "en" || v === "yo" || v === "ha" || v === "ig";

const en = {
  skip: "Skip to main content",
  search: "Search",
  menu: "Menu",
  home: "Home",
  language: "Language",
  navTopics: "Topics",
  navTools: "Tools",
  navCodes: "Codes",
  navContacts: "Contacts",
  navNewToNigeria: "New to Nigeria",
  navStates: "States",
  navLifeEvents: "Life events",
  navOfficialLinks: "Official links",
  navSaved: "Saved",
  footerExplore: "Explore",
  footerHelp: "Help",
  footerHowWeWork: "How we work",
  footerYourRights: "Your rights",
  footerBlurb: "An independent guide service, made for Nigerians at home and abroad. Not a bank, not a government agency, and not affiliated with any of them. We never ask for your PIN, OTP, password, NIN or BVN.",
  linkFreeTools: "Free tools",
  linkCodesDirectory: "Codes directory",
  linkComplaintContacts: "Complaint contacts",
  linkInstitutions: "Institutions",
  linkSavedOnDevice: "Saved on this device",
  linkRequestGuide: "Request a guide",
  linkMethodology: "Methodology & sources",
  linkCorrections: "Corrections",
  linkAbout: "About HowDoI",
  linkSupport: "Support HowDoI",
  linkPrivacy: "Privacy",
  linkTerms: "Terms",
  linkAccessibility: "Accessibility",
  searchPlaceholder: "Search guides, tools, contacts…",
  searchLabel: "Search guides, tools and contacts",
  searchDescribe: "Describe your problem in your own words",
  searchPopular: "Popular searches:",
  searchRecent: "Recent searches",
  searchClear: "Clear",
  groupGuides: "Guides",
  groupGuidesPrep: "Guides in preparation",
  groupTools: "Tools",
  groupContacts: "Contacts",
  groupOfficialLinks: "Official links",
  freeTool: "Free tool",
  seeAllResultsFor: "See all results for",
  factCost: "What it costs",
  factDuration: "How long it takes",
  factNeed: "You will need",
  factChecked: "Last checked",
  factNotConfirmed: "Not confirmed",
  privacyTitle: "Your information stays on your phone — rest assured.",
  privacyBody: "Everything you type in this tool stays on this device. It is not sent to HowDoI, not stored on any server, and nothing is saved — the letter is made right here on your phone, without AI. Close this page and what you typed is gone, unless you copy, print or download the letter yourself.",
  privacyRepeat: "What you type here stays on your phone — it does not go anywhere, and we do not keep it.",
  privacyNever: "Never add your PIN, password, OTP, BVN, NIN or full account/card number.",
  guideReadAll: "Read all",
  guideStepByStep: "Step by step",
  guideDoneThisStep: "I have done this step",
  mtHeading: "Read this page in another language",
  mtNote: "Machine translation — it can make mistakes. The English version is the checked one; confirm important steps in English.",
} as const;
export type DictKey = keyof typeof en;
export type Dictionary = Record<DictKey, string>;

const yo: Dictionary = {
  skip: "Lọ sí àkóónú pàtàkì",
  search: "Wá",
  menu: "Àtòjọ",
  home: "Ilé",
  language: "Èdè",
  navTopics: "Àwọn kókó",
  navTools: "Àwọn irinṣẹ́",
  navCodes: "Àwọn kóòdù",
  navContacts: "Ìbánisọ̀rọ̀",
  navNewToNigeria: "Tuntun sí Nàìjíríà",
  navStates: "Àwọn ìpínlẹ̀",
  navLifeEvents: "Àwọn ìṣẹ̀lẹ̀ ìgbésí ayé",
  navOfficialLinks: "Àwọn ìjápọ̀ ìjọba",
  navSaved: "Tí a fipamọ́",
  footerExplore: "Ṣàwárí",
  footerHelp: "Ìrànlọ́wọ́",
  footerHowWeWork: "Bí a ṣe ń ṣiṣẹ́",
  footerYourRights: "Ẹ̀tọ́ rẹ",
  footerBlurb: "Iṣẹ́ ìtọ́sọ́nà òmìnira, tí a ṣe fún àwọn ọmọ Nàìjíríà ní ilé àti ní òkèèrè. A kì í ṣe báńkì, a kì í ṣe ilé-iṣẹ́ ìjọba, a kò sì ní ìbátan pẹ̀lú ẹnikẹ́ni nínú wọn. A kì í béèrè fún PIN, OTP, ọ̀rọ̀ìpamọ́, NIN tàbí BVN rẹ láé.",
  linkFreeTools: "Àwọn irinṣẹ́ ọ̀fẹ́",
  linkCodesDirectory: "Àtòjọ kóòdù",
  linkComplaintContacts: "Ìbánisọ̀rọ̀ fún ẹ̀sùn",
  linkInstitutions: "Àwọn ilé-iṣẹ́",
  linkSavedOnDevice: "Tí a fipamọ́ sórí ẹ̀rọ yìí",
  linkRequestGuide: "Béèrè ìtọ́sọ́nà",
  linkMethodology: "Ọ̀nà iṣẹ́ àti àwọn orísun",
  linkCorrections: "Àwọn àtúnṣe",
  linkAbout: "Nípa HowDoI",
  linkSupport: "Ṣe àtìlẹ́yìn fún HowDoI",
  linkPrivacy: "Àṣírí",
  linkTerms: "Àwọn òfin",
  linkAccessibility: "Ìrọ̀rùn lílò",
  searchPlaceholder: "Wá ìtọ́sọ́nà, irinṣẹ́, ìbánisọ̀rọ̀…",
  searchLabel: "Wá ìtọ́sọ́nà, irinṣẹ́ àti ìbánisọ̀rọ̀",
  searchDescribe: "Ṣàlàyé ìṣòro rẹ ní ọ̀rọ̀ tìrẹ",
  searchPopular: "Àwọn ìwádìí tí ó gbajúmọ̀:",
  searchRecent: "Àwọn ìwádìí àìpẹ́",
  searchClear: "Parẹ́",
  groupGuides: "Àwọn ìtọ́sọ́nà",
  groupGuidesPrep: "Àwọn ìtọ́sọ́nà tí a ń múra",
  groupTools: "Àwọn irinṣẹ́",
  groupContacts: "Ìbánisọ̀rọ̀",
  groupOfficialLinks: "Àwọn ìjápọ̀ ìjọba",
  freeTool: "Irinṣẹ́ ọ̀fẹ́",
  seeAllResultsFor: "Wo gbogbo èsì fún",
  factCost: "Iye tí ó ná",
  factDuration: "Àkókò tí ó gbà",
  factNeed: "Ohun tí ìwọ yóò nílò",
  factChecked: "Ìgbà tí a yẹ̀ ẹ́ wò kẹ́yìn",
  factNotConfirmed: "A kò tíì jẹ́rìí sí i",
  privacyTitle: "Àlàyé rẹ wà sórí fóònù rẹ — má ṣe yọ̀ lẹ́nu.",
  privacyBody: "Gbogbo ohun tí o bá tẹ̀ sínú irinṣẹ́ yìí wà sórí ẹ̀rọ yìí nìkan. A kì í rán an sí HowDoI, a kì í fipamọ́ sórí ẹ̀rọ ìkànnì kankan, a kò sì ní pa ohunkóhun mọ́ — a ṣe lẹ́tà náà níbí sórí fóònù rẹ, láìsí AI. Tí o bá ti ojú-ìwé yìí, ohun tí o tẹ̀ yóò lọ, àyàfi tí ìwọ fúnra rẹ bá ṣe àdàkọ, tẹ̀ ẹ́ jáde tàbí gbé e jáde.",
  privacyRepeat: "Ohun tí o bá tẹ̀ níbí wà sórí fóònù rẹ — kò lọ síbìkankan, a kò sì ní pa á mọ́.",
  privacyNever: "Má ṣe fi PIN, ọ̀rọ̀ìpamọ́, OTP, BVN, NIN tàbí nọ́mbà àkàǹtì tàbí káàdì rẹ ní kíkún kún un láé.",
  guideReadAll: "Ka gbogbo rẹ̀",
  guideStepByStep: "Ìgbésẹ̀ ní ìgbésẹ̀",
  guideDoneThisStep: "Mo ti ṣe ìgbésẹ̀ yìí",
  mtHeading: "Ka ojú-ìwé yìí ní èdè mìíràn",
  mtNote: "Ìtumọ̀ ẹ̀rọ ni — ó lè ṣe àṣìṣe. Ẹ̀yà Gẹ̀ẹ́sì ni a yẹ̀ wò; jẹ́rìí sí àwọn ìgbésẹ̀ pàtàkì ní Gẹ̀ẹ́sì.",
};

const ha: Dictionary = {
  skip: "Tsallake zuwa babban abun ciki",
  search: "Bincika",
  menu: "Jerin zaɓi",
  home: "Gida",
  language: "Harshe",
  navTopics: "Batutuwa",
  navTools: "Kayan aiki",
  navCodes: "Lambobi",
  navContacts: "Tuntuɓa",
  navNewToNigeria: "Sabon zuwa Nijeriya",
  navStates: "Jihohi",
  navLifeEvents: "Abubuwan rayuwa",
  navOfficialLinks: "Hanyoyin hukuma",
  navSaved: "An adana",
  footerExplore: "Bincika",
  footerHelp: "Taimako",
  footerHowWeWork: "Yadda muke aiki",
  footerYourRights: "Haƙƙinku",
  footerBlurb: "Sabis na jagora mai zaman kansa, da aka yi wa 'yan Nijeriya a gida da waje. Mu ba banki ba ne, ba hukumar gwamnati ba, kuma ba mu da alaƙa da kowannensu. Ba mu taɓa neman PIN, OTP, kalmar sirri, NIN ko BVN ɗinka ba.",
  linkFreeTools: "Kayan aiki kyauta",
  linkCodesDirectory: "Jerin lambobi",
  linkComplaintContacts: "Adireshin ƙorafe-ƙorafe",
  linkInstitutions: "Hukumomi",
  linkSavedOnDevice: "An adana a wannan na'ura",
  linkRequestGuide: "Nemi jagora",
  linkMethodology: "Hanyar aiki da tushe",
  linkCorrections: "Gyare-gyare",
  linkAbout: "Game da HowDoI",
  linkSupport: "Tallafa wa HowDoI",
  linkPrivacy: "Sirri",
  linkTerms: "Sharuɗɗa",
  linkAccessibility: "Sauƙin amfani",
  searchPlaceholder: "Bincika jagorori, kayan aiki, adireshi…",
  searchLabel: "Bincika jagorori, kayan aiki da adireshi",
  searchDescribe: "Bayyana matsalarka da kalmominka",
  searchPopular: "Binciken da aka fi yi:",
  searchRecent: "Binciken kwanan nan",
  searchClear: "Goge",
  groupGuides: "Jagorori",
  groupGuidesPrep: "Jagororin da ake shiryawa",
  groupTools: "Kayan aiki",
  groupContacts: "Tuntuɓa",
  groupOfficialLinks: "Hanyoyin hukuma",
  freeTool: "Kayan aiki kyauta",
  seeAllResultsFor: "Duba duk sakamako na",
  factCost: "Nawa ne farashinsa",
  factDuration: "Tsawon lokacin da yake ɗauka",
  factNeed: "Abin da za ku buƙata",
  factChecked: "Lokacin da aka duba na ƙarshe",
  factNotConfirmed: "Ba a tabbatar ba",
  privacyTitle: "Bayanan ku suna kan wayarku — ku kwantar da hankalinku.",
  privacyBody: "Duk abin da ka rubuta a wannan kayan aiki yana kan wannan na'ura kawai. Ba a aika shi zuwa HowDoI ba, ba a adana shi a wani sabar ba, kuma ba a ajiye komai — an yi wasiƙar ne a nan kan wayarka, ba tare da AI ba. Idan ka rufe wannan shafi, abin da ka rubuta zai ɓace, sai dai idan ka kwafa, ka buga ko ka sauke wasiƙar da kanka.",
  privacyRepeat: "Abin da ka rubuta a nan yana kan wayarka — ba ya zuwa ko'ina, kuma ba ma adana shi.",
  privacyNever: "Kada ka taɓa saka PIN, kalmar sirri, OTP, BVN, NIN ko cikakken lambar asusu ko katinka.",
  guideReadAll: "Karanta duka",
  guideStepByStep: "Mataki-mataki",
  guideDoneThisStep: "Na yi wannan mataki",
  mtHeading: "Karanta wannan shafi a wani harshe",
  mtNote: "Fassarar inji ce — tana iya yin kuskure. Ta Turanci ce aka duba; tabbatar da matakai masu muhimmanci a Turanci.",
};

const ig: Dictionary = {
  skip: "Gafee gaa na ọdịnaya bụ isi",
  search: "Chọọ",
  menu: "Nhọrọ",
  home: "Ụlọ",
  language: "Asụsụ",
  navTopics: "Isiokwu",
  navTools: "Ngwaọrụ",
  navCodes: "Koodu",
  navContacts: "Nkwukọrịta",
  navNewToNigeria: "Ọhụrụ na Naịjirịa",
  navStates: "Steeti",
  navLifeEvents: "Ihe omume ndụ",
  navOfficialLinks: "Njikọ gọọmentị",
  navSaved: "Echekwara",
  footerExplore: "Nyochaa",
  footerHelp: "Enyemaka",
  footerHowWeWork: "Otu anyị si arụ ọrụ",
  footerYourRights: "Ikike gị",
  footerBlurb: "Ọrụ nduzi nọọrọ onwe ya, emere maka ndị Naịjirịa n'ụlọ na mba ọzọ. Anyị abụghị ụlọ akụ, ọ bụghị ụlọ ọrụ gọọmentị, anyị enweghịkwa njikọ ọ bụla na nke ọ bụla n'ime ha. Anyị anaghị arịọ PIN, OTP, okwuntughe, NIN ma ọ bụ BVN gị.",
  linkFreeTools: "Ngwaọrụ n'efu",
  linkCodesDirectory: "Nchịkọta koodu",
  linkComplaintContacts: "Nkwukọrịta mkpesa",
  linkInstitutions: "Ụlọ ọrụ",
  linkSavedOnDevice: "Echekwara na ngwaọrụ a",
  linkRequestGuide: "Rịọ nduzi",
  linkMethodology: "Usoro na isi mmalite",
  linkCorrections: "Ndozi",
  linkAbout: "Maka HowDoI",
  linkSupport: "Kwado HowDoI",
  linkPrivacy: "Nzuzo",
  linkTerms: "Ọnọdụ",
  linkAccessibility: "Mfe ojiji",
  searchPlaceholder: "Chọọ nduzi, ngwaọrụ, nkwukọrịta…",
  searchLabel: "Chọọ nduzi, ngwaọrụ na nkwukọrịta",
  searchDescribe: "Kọwaa nsogbu gị n'okwu nke gị",
  searchPopular: "Nchọcha ndị ama ama:",
  searchRecent: "Nchọcha nso nso a",
  searchClear: "Hichapụ",
  groupGuides: "Nduzi",
  groupGuidesPrep: "Nduzi a na-akwado",
  groupTools: "Ngwaọrụ",
  groupContacts: "Nkwukọrịta",
  groupOfficialLinks: "Njikọ gọọmentị",
  freeTool: "Ngwaọrụ n'efu",
  seeAllResultsFor: "Hụ nsonaazụ niile maka",
  factCost: "Ego ole ọ na-efu",
  factDuration: "Oge ole ọ na-ewe",
  factNeed: "Ihe ị ga-achọ",
  factChecked: "Oge ikpeazụ enyochara ya",
  factNotConfirmed: "Ekwenyebeghị ya",
  privacyTitle: "Ozi gị dị na ekwentị gị — obi dị gị jụụ.",
  privacyBody: "Ihe ọ bụla ị pịnyere n'ime ngwaọrụ a dị naanị na ngwaọrụ a. Eziteghị ya na HowDoI, echekwaghị ya na sava ọ bụla, ọ dịghịkwa ihe echekwara — emere akwụkwọ ozi a ebe a na ekwentị gị, na-enweghị AI. Mechie peeji a, ihe ị pịnyere agaala, belụsọ na ị depụtaghachiri, bipụtaghachiri ma ọ bụ budata akwụkwọ ozi a n'onwe gị.",
  privacyRepeat: "Ihe ị pịnyere ebe a dị na ekwentị gị — ọ naghị aga ebe ọ bụla, anyị anaghịkwa edebe ya.",
  privacyNever: "Etinyela PIN, okwuntughe, OTP, BVN, NIN ma ọ bụ nọmba akaụntụ ma ọ bụ kaadị gị zuru ezu.",
  guideReadAll: "Gụọ niile",
  guideStepByStep: "Nzọụkwụ site na nzọụkwụ",
  guideDoneThisStep: "Emeworom nzọụkwụ a",
  mtHeading: "Gụọ peeji a n'asụsụ ọzọ",
  mtNote: "Ntụgharị igwe ka ọ bụ — ọ nwere ike imehie. Nke Bekee ka enyochara; kwado nzọụkwụ ndị dị mkpa na Bekee.",
};

export const DICTIONARIES: Record<Locale, Dictionary> = { en, yo, ha, ig };
/**
 * Keys allowed to fall back to English in a non-English locale.
 * EMPTY by design: Tier-1 chrome is fully translated for yo/ha/ig.
 * If a future key ships English-only, it must be listed here with a
 * reason in docs/TRANSLATION_2026-12-04.md — the completeness test
 * fails otherwise.
 */
export const FALLBACK_ALLOWLIST: DictKey[] = [];
export const translate = (locale: Locale, key: DictKey): string =>
  DICTIONARIES[locale][key] ?? DICTIONARIES.en[key];

/**
 * Tier-2 machine-translation URL (Google Translate's page-translate
 * endpoint). A PLAIN LINK — no third-party JS is embedded in our
 * pages by us, and nothing about the translated view is presented
 * as a verified edition.
 */
export const machineTranslateUrl = (pageUrl: string, target: Exclude<Locale, "en">): string =>
  `https://translate.google.com/translate?sl=en&tl=${target}&u=${encodeURIComponent(pageUrl)}`;
