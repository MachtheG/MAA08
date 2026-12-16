import type { Locale } from "./config";

/**
 * Copy for the "A New Dawn" redesign: the brand lock-up, the slogan, the
 * new sections and the interface labels they need.
 *
 * Brand lines (the lock-up, the slogan "A New Dawn for Wajir." and the
 * Somali line "Waaberi Cusub · Our Vision, Our Future") are set exactly as
 * in the brand kit in every locale.
 *
 * Where a Kiswahili or Somali translation was not certain, the English is
 * used and the line is marked "CONFIRM translation".
 */
export type DawnCopy = {
  lockup: { kicker: string; subline: string; compactLine: string };
  slogan: { lead: string; tail: string };
  somaliLine: string;
  electionDay: string;
  electionDayShort: string;
  nav: { story: string; vision: string; record: string; wards: string; news: string; getInvolved: string; donate: string };
  hero: { portraitAlt: string; explore: string };
  rays: { kicker: string; title: string; body: string; hint: string; visit: string };
  timeline: { kicker: string; title: string };
  vision: { kicker: string; title: string; readMore: string; seeAll: string; onThisPage: string };
  story: { kicker: string; title: string; readStory: string; photoAlt: string };
  cta: { kicker: string; title: string; body: string; donate: string; involved: string };
  news: { kicker: string; title: string; seeAll: string; all: string; empty: string; filterLabel: string };
  constituencies: {
    kicker: string;
    title: string;
    intro: string;
    find: string;
    findLabel: string;
    choose: string;
    population: string;
    voters: string;
    priorities: string;
    wards: string;
    wardsPending: string;
    ray: string;
  };
  record: { source: string };
  getInvolved: { volunteerAnchor: string; donateAnchor: string };
  form: {
    required: string;
    nameError: string;
    phoneError: string;
    emailError: string;
    summary: string;
    sending: string;
    successBody: string;
  };
  footer: {
    explore: string;
    takePart: string;
    campaign: string;
    follow: string;
    copyright: string;
    draftNotice: string;
    credits: string;
    privacy: string;
    contact: string;
  };
  notFound: { kicker: string; title: string; body: string; home: string };
  /** Launch-safe wording used instead of draft-flavoured lines when NEXT_PUBLIC_PRESENTATION_MODE is on. */
  presentation: { recordIntro: string; mapCaption: string; donateBody: string; transparencyBody: string; donateSoonTitle: string; donateSoonBody: string; donateSoonCta: string };
};

const en: DawnCopy = {
  lockup: {
    kicker: "Hon. Amb. Mohamed Abdi",
    subline: "For Governor · Wajir County · 2027",
    compactLine: "Governor · Wajir 2027",
  },
  slogan: { lead: "A New Dawn", tail: "for Wajir." },
  somaliLine: "Waaberi Cusub · Our Vision, Our Future",
  electionDay: "Election Day · Tue 10 August 2027",
  electionDayShort: "10 Aug 2027",
  nav: {
    story: "The Story",
    vision: "Vision",
    record: "Record",
    wards: "Wajir's Six Constituencies",
    news: "News",
    getInvolved: "Get Involved",
    donate: "Donate",
  },
  hero: {
    portraitAlt: "Portrait of Hon. Amb. Mohamed Abdi Affey against a dawn sky.",
    explore: "Explore the record",
  },
  rays: {
    kicker: "The mark",
    title: "Six rays, one county.",
    body: "One ray for each constituency. One county.",
    hint: "Select a ray to visit its constituency.",
    visit: "Visit",
  },
  timeline: { kicker: "The record", title: "Three decades in public service" },
  vision: {
    kicker: "Priorities",
    title: "A vision for Wajir",
    readMore: "Read more",
    seeAll: "See all priorities",
    onThisPage: "On this page",
  },
  story: {
    kicker: "The Story",
    title: "From Wajir to the world's tables — and home again.",
    readStory: "Read the full story",
    photoAlt: "Mohamed Abdi Affey with young people in Wajir County.",
  },
  cta: {
    kicker: "Take part",
    title: "This campaign belongs to Wajir.",
    body: "Volunteer your time, host a conversation in your ward, or help power the campaign. Every hand brings the new dawn closer.",
    donate: "Donate",
    involved: "Get involved",
  },
  news: {
    kicker: "News & events",
    title: "From the campaign",
    seeAll: "All news",
    all: "All",
    empty: "Nothing here yet. New stories and events will appear as the campaign travels the county.",
    filterLabel: "Filter by category",
  },
  constituencies: {
    kicker: "Wajir County",
    title: "Wajir's Six Constituencies",
    intro: "Six constituencies, one county — and one ray of the sun for each. Find yours and see the campaign's local focus.",
    find: "Find your constituency",
    findLabel: "Your constituency",
    choose: "Choose a constituency…",
    population: "Population",
    voters: "Registered voters",
    priorities: "Local focus",
    wards: "Wards",
    wardsPending: "Ward list to be confirmed by the campaign.",
    ray: "Ray",
  },
  record: { source: "Source" },
  getInvolved: { volunteerAnchor: "Volunteer", donateAnchor: "Donate" },
  form: {
    required: "Required",
    nameError: "Please enter your full name.",
    phoneError: "Please enter a phone number we can reach you on, e.g. 0712 345 678.",
    emailError: "Please check the email address, or leave it blank.",
    summary: "Please correct the highlighted fields.",
    sending: "Sending…",
    successBody: "A member of the campaign team in your constituency will be in touch soon.",
  },
  footer: {
    explore: "Explore",
    takePart: "Take part",
    campaign: "Campaign",
    follow: "Follow the campaign",
    copyright: "© 2026 Mohamed Abdi Affey Campaign",
    draftNotice: "Review draft — some content awaits campaign confirmation.",
    credits: "Photo credits",
    privacy: "Privacy",
    contact: "Contact",
  },
  notFound: {
    kicker: "Page not found",
    title: "This page hasn't risen yet.",
    body: "The page you were looking for has moved or does not exist. The dawn is still on its way — start again from the home page.",
    home: "Return home",
  },
  presentation: {
    recordIntro: "Every entry below is drawn from Mohamed Abdi Affey's public record, each with its source.",
    mapCaption: "Constituency boundaries are shown for orientation. Official boundaries are set by the IEBC.",
    donateBody: "Grassroots support keeps this movement independent and close to the people it serves.",
    transparencyBody: "Political donations in Kenya are governed by campaign-finance law, and this campaign works within it.",
    donateSoonTitle: "M-Pesa giving opens soon.",
    donateSoonBody: "The campaign's official Paybill will be published here. Until then, the strongest support you can give is your time.",
    donateSoonCta: "Volunteer with the campaign",
  },
};

const sw: DawnCopy = {
  ...en,
  electionDay: "Siku ya Uchaguzi · Jumanne 10 Agosti 2027",
  electionDayShort: "10 Ago 2027",
  nav: {
    story: "Hadithi",
    vision: "Dira",
    record: "Rekodi",
    wards: "Maeneo Bunge Sita ya Wajir",
    news: "Habari",
    getInvolved: "Jiunge Nasi",
    donate: "Changia",
  },
  hero: {
    portraitAlt: "Picha ya Mhe. Bal. Mohamed Abdi Affey mbele ya anga la alfajiri.",
    explore: "Chunguza rekodi",
  },
  rays: {
    kicker: "Nembo",
    title: "Miale sita, kaunti moja.",
    body: "Mwale mmoja kwa kila eneo bunge. Kaunti moja.",
    hint: "Chagua mwale ili kutembelea eneo bunge lake.",
    visit: "Tembelea",
  },
  timeline: { kicker: "Rekodi", title: "Miongo mitatu ya utumishi wa umma" },
  vision: {
    kicker: "Vipaumbele",
    title: "Dira ya Wajir",
    readMore: "Soma zaidi",
    seeAll: "Tazama vipaumbele vyote",
    onThisPage: "Katika ukurasa huu",
  },
  story: {
    kicker: "Hadithi",
    // CONFIRM translation
    title: "Kutoka Wajir hadi meza za dunia — na kurudi nyumbani.",
    readStory: "Soma hadithi kamili",
    photoAlt: "Mohamed Abdi Affey pamoja na vijana katika Kaunti ya Wajir.",
  },
  cta: {
    kicker: "Shiriki",
    title: "Kampeni hii ni ya Wajir.",
    // CONFIRM translation
    body: "Jitolee muda wako, andaa mazungumzo katika wadi yako, au saidia kuendesha kampeni. Kila mkono unaleta alfajiri mpya karibu zaidi.",
    donate: "Changia",
    involved: "Jiunge nasi",
  },
  news: {
    kicker: "Habari na matukio",
    title: "Kutoka kwa kampeni",
    seeAll: "Habari zote",
    all: "Zote",
    // CONFIRM translation
    empty: "Hakuna kitu hapa bado. Habari na matukio mapya yataonekana kampeni inapozunguka kaunti.",
    filterLabel: "Chuja kwa aina",
  },
  constituencies: {
    kicker: "Kaunti ya Wajir",
    title: "Maeneo Bunge Sita ya Wajir",
    // CONFIRM translation
    intro: "Maeneo bunge sita, kaunti moja — na mwale mmoja wa jua kwa kila moja. Tafuta lako uone mwelekeo wa kampeni hapo.",
    find: "Tafuta eneo bunge lako",
    findLabel: "Eneo bunge lako",
    choose: "Chagua eneo bunge…",
    population: "Idadi ya watu",
    voters: "Wapiga kura waliosajiliwa",
    priorities: "Mwelekeo wa eneo",
    wards: "Wadi",
    wardsPending: "Orodha ya wadi itathibitishwa na kampeni.",
    ray: "Mwale",
  },
  record: { source: "Chanzo" },
  getInvolved: { volunteerAnchor: "Jitolee", donateAnchor: "Changia" },
  form: {
    required: "Inahitajika",
    nameError: "Tafadhali andika jina lako kamili.",
    phoneError: "Tafadhali andika nambari ya simu, mfano 0712 345 678.",
    emailError: "Tafadhali kagua barua pepe, au iache wazi.",
    summary: "Tafadhali sahihisha sehemu zilizoangaziwa.",
    sending: "Inatuma…",
    // CONFIRM translation
    successBody: "Mwanachama wa timu ya kampeni katika eneo bunge lako atawasiliana nawe hivi karibuni.",
  },
  footer: {
    explore: "Chunguza",
    takePart: "Shiriki",
    campaign: "Kampeni",
    follow: "Fuatilia kampeni",
    copyright: "© 2026 Kampeni ya Mohamed Abdi Affey",
    draftNotice: "Rasimu ya ukaguzi — baadhi ya maudhui yanasubiri uthibitisho wa kampeni.",
    credits: "Picha",
    privacy: "Faragha",
    contact: "Wasiliana",
  },
  notFound: {
    kicker: "Ukurasa haukupatikana",
    // CONFIRM translation
    title: "Ukurasa huu bado haujachomoza.",
    body: "Ukurasa uliokuwa ukitafuta umehamishwa au haupo. Anza tena kutoka ukurasa wa nyumbani.",
    home: "Rudi nyumbani",
  },
  // CONFIRM translation
  presentation: {
    recordIntro: "Kila kipengele hapa chini kimetokana na rekodi ya umma ya Mohamed Abdi Affey, pamoja na chanzo chake.",
    mapCaption: "Mipaka ya maeneo bunge imeonyeshwa kwa mwelekeo tu. Mipaka rasmi huwekwa na IEBC.",
    donateBody: "Msaada wa mashinani unaifanya harakati hii kuwa huru na karibu na watu inaowahudumia.",
    transparencyBody: "Michango ya kisiasa nchini Kenya inasimamiwa na sheria ya fedha za kampeni, na kampeni hii inaifuata kikamilifu.",
    donateSoonTitle: "Michango kwa M-Pesa itafunguliwa hivi karibuni.",
    donateSoonBody: "Paybill rasmi ya kampeni itachapishwa hapa. Hadi wakati huo, msaada mkubwa unaoweza kutoa ni muda wako.",
    donateSoonCta: "Jitolee na kampeni",
  },
};

/* Somali. The existing Somali copy in this repo needs a native speaker's
   review throughout; new strings below use English where the Somali was not
   certain. CONFIRM translation: every English string in this object. */
const so: DawnCopy = {
  ...en,
  electionDay: "Maalinta Doorashada · Talaado 10 Agoosto 2027",
  electionDayShort: "10 Agoosto 2027",
  nav: {
    ...en.nav,
    // CONFIRM translation: these reuse the repo's existing Somali labels.
    story: "Hadithu",
    record: "Rekodka",
    getInvolved: "Ku Lug Leh",
    donate: "Taageero",
  },
  footer: { ...en.footer, copyright: "© 2026 Ololaha Mohamed Abdi Affey" }, // CONFIRM translation
  // CONFIRM translation — native Somali review needed
  presentation: {
    recordIntro: "Wax kasta oo hoos ku qoran waxaa laga soo xigtay diiwaanka dadweynaha ee Mohamed Abdi Affey, mid walbana ilihiisa ayuu leeyahay.",
    mapCaption: "Xuduudaha degmooyinka doorashada waxaa loo muujiyay hage ahaan. Xuduudaha rasmiga ah waxaa dejiya IEBC.",
    donateBody: "Taageerada dadka hoose ayaa ololahan ka dhigta mid madax-bannaan oo u dhow dadka uu u adeego.",
    transparencyBody: "Deeqaha siyaasadda ee Kenya waxaa xukuma sharciga maaliyadda ololaha, ololahanna si buuxda ayuu u raacaa.",
    donateSoonTitle: "Deeqaha M-Pesa dhowaan ayay furmayaan.",
    donateSoonBody: "Paybill-ka rasmiga ah ee ololaha halkan ayaa lagu daabici doonaa. Ilaa inta, taageerada ugu weyn ee aad bixin karto waa waqtigaaga.",
    donateSoonCta: "Iska diiwaangeli ololaha",
  },
};

export const dawnCopy: Record<Locale, DawnCopy> = { en, sw, so };
