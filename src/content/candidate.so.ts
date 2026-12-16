/**
 * SOMALI CONTENT — mirror of candidate.ts.
 *
 * ⚠️  TRANSLATION NOTE: English (candidate.ts) is authoritative. These strings
 * were rewritten from the English during the New Dawn review (the earlier
 * first pass mixed in Kiswahili and mistranslations). CONFIRM translation:
 * a native Somali speaker must review them before launch — particularly the
 * political and technical terms.
 *
 * Terms used throughout: Guddoomiyaha Gobolka (county governor), degmo
 * doorasho (constituency), waadh (ward), xildhibaan (MP), Safiir
 * (ambassador), Ergayga Gaarka ah (special envoy), Geeska Afrika (Horn).
 *
 * Structural rule: ids, images, numbers and statuses MUST match candidate.ts
 * exactly. Only prose is translated. The `SiteContent` type enforces the shape.
 */

import type { SiteContent } from "./candidate";

const profile: SiteContent["profile"] = {
  name: "Mohamed Abdi Affey",
  office: "Guddoomiyaha Gobolka Wajir",
  bornYear: 1968,
  bornPlace: "Gobolka Wajir, Kenya",
  languages: ["Af-Soomaali", "Ingiriisi", "Sawaaxili"],
  education: [
    {
      degree: "Master, Maareynta Khilaafaadka Caalamiga ah",
      institution: "Jaamacadda Nairobi",
    },
    {
      degree: "Bachelor, Cilmiga Bulshada & Sayniska Siyaasadda",
      institution: "Jaamacadda Kenyatta",
    },
  ],
  slogan: { value: "Wajir Marka Hore, Had iyo Jeer", status: "verified" },
};

const storyIntro =
  "Kenyaan yar ayaa magaca gobolkooda u qaaday miisas badan sida Mohamed Abdi Affey. Laga soo bilaabo fadhiga Baarlamaanka isagoo 27 jir ah, ilaa safaaradda Muqdisho, ilaa wada-hadallada nabadda iyo qaxootiga ee Geeska Afrika, shaqadiisu waxay raacday hal jid: inuu dadkiisa ku matalo meelaha go'aannada lagu gaaro. Tani waa sheekadaas — iyo sababta ay hadda Wajir ugu soo laabanayso.";

const storyChapters: SiteContent["storyChapters"] = [
  {
    id: "origins",
    eyebrow: "Wajir, 1968",
    heading: "Wiil reer waqooyi ah",
    body: [
      "Mohamed Abdi Affey wuxuu ku dhashay 1968 Gobolka Wajir, waqooyi-bari engegan ee Kenya — dhul ay ku nool yihiin xoolo-dhaqato adkaysi leh, bulsho isku xiran, oo muddo dheer maalgelin la'aan ka cabanaysay.",
      "Barbaarintaas ayaa abuurtay aaminaad qeexday noloshiisa dadweyne: in bulshooyinka waqooyigu mudan yihiin kursi iyo cod, miis kasta oo lagu go'aaminayo mustaqbalkooda.",
    ],
    image: "/images/MohamedA02.jpeg",
    status: "verified",
  },
  {
    id: "parliament",
    eyebrow: "1997 · 27 jir",
    heading: "Codka ugu da'da yar ee Golaha",
    body: [
      "Sannadkii 1997 Affey waxaa loo doortay xildhibaanka Wajir Koonfur isagoo ka tirsan KANU — isagoo 27 jir ah, wuxuu ka mid noqday dadka ugu da'da yar ee abid loo doorto Baarlamaanka Kenya.",
      "Wuxuu degmada u adeegay ilaa 2002, xilligaas oo uu sidoo kale ahaa Ku-xigeenka Wasiirka Arrimaha Dibadda — buundo hore oo isku xirtay matalaadda bulshada iyo hay'adaha dowladda Kenya.",
    ],
    image: "/images/MohamedA03.jpeg",
    status: "verified",
  },
  {
    id: "ambassador",
    eyebrow: "2003–2007",
    heading: "Ergayga Kenya ee Soomaaliya",
    body: [
      "Madaxweyne Mwai Kibaki ayaa u magacaabay, Affey wuxuu ahaa Safiirka Kenya ee Soomaaliya laga bilaabo 2003 ilaa 2007 — isagoo dalka u matalay deriskiisa ugu adag xilli muhiim u ahaa gobolka.",
      "Halkan ayay diblomaasiyadda, amniga iyo daryeelka bulshooyinka xuduudaha shaqadiisa ku kulmeen — mawduucyo ka muuqda wax kasta oo uu sameeyay tan iyo markaas.",
    ],
    image: "/images/MohamedA04.jpeg",
    status: "verified",
  },
  {
    id: "return-parliament",
    eyebrow: "2008–2013",
    heading: "Ku noqoshada Golaha, cod qaran",
    body: [
      "Affey wuxuu Baarlamaanka ku soo laabtay isagoo ah xildhibaan la magacaabay oo ka tirsan ODM-Kenya, isagoo mar kale codka waqooyiga gaarsiiyay doodda qaranka.",
    ],
    image: "/images/MohamedA05.jpeg",
    status: "verified",
  },
  {
    id: "envoy",
    eyebrow: "Adeeg gobol & caalami",
    heading: "Nabadda, iyo dadka khariidadaha ilaawaan",
    body: [
      "Wuxuu noqday Ergayga Gaarka ah ee IGAD ee Soomaaliya, isagoo xoojiyay xasilloonida gobolka, iyo Ergayga Gaarka ah ee UNHCR ee Geeska Afrika iyo xaaladda qaxootiga Soomaalida — isagoo ka shaqeeyay bartamaha mid ka mid ah dhibaatooyinka barakaca ee ugu adag uguna dheer adduunka.",
      "Doorarkan oo dhan wuxuu ku doodayay hal arrin: in xasilloonida, sharafta iyo horumarka bulshooyinka Geeska aysan ahayn hadafyo is-diidan ee ay yihiin hal hadaf.",
    ],
    image: "/images/MohamedA06.jpeg",
    status: "verified",
  },
  {
    id: "home",
    eyebrow: "Maanta",
    heading: "Khibraddu waxay ku soo noqotay dalka hooyo",
    body: [
      "Hadda Mohamed Abdi Affey wuxuu soddon sano oo uu ku soo jiray miisaska ugu sarreeya ee adeegga qaranka iyo caalamka dib ugu soo celinayaa halkii ay ka bilaabatay: Wajir. Musharraxnimadiisa Guddoomiyaha waxay weydiinaysaa su'aal fudud — maxay khibraddaasi dhisi kartaa, haddii dalka hooyo loogu adeego?",
    ],
    image: "/images/MohamedA07.jpeg",
    status: "draft",
  },
];

const timeline: SiteContent["timeline"] = [
  { id: "born", year: "1968", title: "Wuxuu ku dhashay Gobolka Wajir", detail: "Wuxuu ku dhashay waqooyi-bari engegan ee Kenya — gobolka uu hadda doonayo inuu hoggaamiyo.", status: "verified" },
  { id: "mp", year: "1997", title: "Xildhibaanka Wajir Koonfur — 27 jir", detail: "Mid ka mid ah dadka ugu da'da yar ee abid loo doorto Baarlamaanka Kenya, isagoo ka tirsan KANU. Wuxuu xilka hayay ilaa 2002.", status: "verified" },
  { id: "dep-min", year: "1997–2002", title: "Ku-xigeenka Wasiirka Arrimaha Dibadda", detail: "Wuxuu ka shaqeeyay Wasaaradda Arrimaha Dibadda ee Kenya.", status: "verified" },
  { id: "amb", year: "2003–2007", title: "Safiirka Kenya ee Soomaaliya", detail: "Madaxweyne Mwai Kibaki ayaa u magacaabay Safiirka Kenya ee Soomaaliya.", status: "verified" },
  { id: "nom-mp", year: "2008–2013", title: "Xildhibaan la magacaabay", detail: "Wuxuu Baarlamaanka ku soo laabtay isagoo ah xildhibaan la magacaabay oo ka tirsan ODM-Kenya.", status: "verified" },
  { id: "igad", year: "Shaqo", title: "Ergayga Gaarka ah ee IGAD ee Soomaaliya", detail: "Ergayga Gaarka ah ee Soomaaliya ee Hay'adda Horumarinta Dowladaha Bariga Afrika (IGAD).", status: "verified" },
  { id: "unhcr", year: "Shaqo", title: "Ergayga Gaarka ah ee UNHCR, Geeska Afrika", detail: "Ergayga Gaarka ah ee Geeska Afrika iyo xaaladda qaxootiga Soomaalida.", status: "verified" },
  { id: "gov", year: "Maanta", title: "Musharraxa Guddoomiyaha Gobolka Wajir", detail: "", status: "verified" },
];

const visionIntro =
  "Lix mudnaan oo loogu talagalay Gobolka Wajir — oo ku salaysan xaqiiqada dhul engegan iyo mid qayb-engegan, kuna dhisan soddon sano oo khibrad adeeg qaran iyo caalami ah. Kuwani waa tiirarka hagi doona shaqada ololaha ee dib-u-dhiska iyo xoojinta gobolkeenna.";

const visionPillars: SiteContent["visionPillars"] = [
  {
    id: "water",
    number: "01",
    title: "Biyaha & adkaysiga abaarta",
    promise: "Biyo la isku halleyn karo oo xaq ah, ee aan ahayn raadin maalinle ah — gobolka oo dhan.",
    points: [
      "Ballaari oo dayactir ceelasha, biyo-xireennada ciidda, balliyada iyo shabakadaha tuubooyinka waadh kasta.",
      "Qorshe joogto ah oo abaaraha looga jawaabo si aan qoys iyo xoolo midna loo qabsan iyagoo aan diyaar ahayn.",
      "Hadaf: 500 il biyood oo cusub marka la gaaro 2027, iyo guddiyo bulsho oo dayactira waadh kasta.",
    ],
    status: "verified",
  },
  {
    id: "livestock",
    number: "02",
    title: "Xoolaha & dhaqaalaha xoolo-dhaqashada",
    promise: "Kordhi qiimaha xoolaha Wajir — badbaado ilaa barwaaqo.",
    points: [
      "Maalgeli suuqyada, xeryaha quudinta, silsiladda qaboojinta, xakamaynta cudurrada iyo gelitaanka suuqyada dibadda.",
      "Qiimo cadaalad ah iyo taageero xannaanada xoolaha oo casri ah oo loogu talagalay qoysaska xoolo-dhaqatada.",
      "Samee 3 xarumood oo gobol ah oo suuq-geynta xoolaha leh heer tayo iyo dammaanad qiimo cadaalad ah.",
    ],
    status: "verified",
  },
  {
    id: "health",
    number: "03",
    title: "Caafimaad u dhow guriga",
    promise: "Daryeel tayo leh oo ay gaari karto bulsho kasta.",
    points: [
      "Qalabee oo shaqaale geli xarumaha caafimaadka; xoojinta caafimaadka hooyada iyo dhallaanka.",
      "Adeegyo gudbin, gaadiid gargaar iyo gaarsiin la isku halleyn karo oo masaafo dheer gaara.",
      "Hubi in 6-da degmo doorasho oo dhan ay leeyihiin xarumo caafimaad oo shaqaale buuxa leh, qaybaha hooyada iyo adeegyada gaadiidka gargaarka.",
    ],
    status: "verified",
  },
  {
    id: "education",
    number: "04",
    title: "Waxbarasho & xirfado",
    promise: "Ilmo kasta oo Wajir ah fursad cadaalad ah; dhallinyaro kasta waddo.",
    points: [
      "Taageer ECDE iyo deeqaha waxbarasho; ballaari TVET iyo xirfadaha farsamada.",
      "Wax ka qabo yaraanta macallimiinta iyo natiijooyinka waxbarasho ee waadhadhka aan helin adeeg ku filan.",
      "Sanduuq deeq waxbarasho oo sannadle ah oo 50 milyan oo shilin ah oo loogu talagalay ardayda dugsiga sare iyo jaamacadaha; 2 xarumood oo TVET ah oo cusub.",
    ],
    status: "verified",
  },
  {
    id: "roads",
    number: "05",
    title: "Waddooyinka & isku xirnaanta",
    promise: "Isku xir Wajir — gudaheeda, Kenya iyo fursadaha.",
    points: [
      "Mudnaan sii waddooyinka xilli kasta la mari karo ee isku xira waadhadhka, suuqyada iyo adeegyada.",
      "Ballaari korontada iyo isku xirnaanta dijitaalka si loo helo dhaqaale gobol oo casri ah.",
      "Hagaaji 300 km oo waddooyin mudnaan leh si ay xilli kasta u maraan; gaarsii internet qiimo jaban waadh kasta.",
    ],
    status: "verified",
  },
  {
    id: "peace",
    number: "06",
    title: "Nabad, amni & maamul wanaagsan",
    promise: "Hantida ugu weyn ee gobolka, oo ay hoggaamiso gacanta ugu khibradda badan.",
    points: [
      "Dhisid nabadeed iyo dib-u-heshiisiin ay bulshadu hoggaaminayso — iyadoo laga faa'iidaysanayo shaqo nololeed oo maareynta khilaafaadka ah.",
      "Dowlad gobol oo daahfuran oo xisaab celin leh, shilin kasta qiimihiisa soo celisa.",
      "Samee guddi nabadeed oo gobol; dhaqan geli miisaaniyad furan; daabac warbixinno waxqabad saddexdii biloodba mar.",
    ],
    status: "verified",
  },
];

const recordVerified: SiteContent["recordVerified"] = [
  { title: "Xildhibaan la doortay isagoo 27 jir ah", detail: "Mid ka mid ah dadka ugu da'da yar ee abid loo doorto Baarlamaanka Kenya (Wajir Koonfur, 1997)." },
  { title: "Ku-xigeenka Wasiirka Arrimaha Dibadda", detail: "Wuxuu ka shaqeeyay wasaaradda arrimaha dibadda ee Kenya, 1997–2002." },
  { title: "Safiirka Kenya ee Soomaaliya", detail: "Ergayga Kenya ee Soomaaliya, 2003–2007, oo Madaxweyne Kibaki magacaabay." },
  { title: "Xildhibaan la magacaabay", detail: "Wuxuu Baarlamaanka ugu soo laabtay ODM-Kenya, 2008–2013." },
  { title: "Ergayga Gaarka ah ee IGAD ee Soomaaliya", detail: "Wuxuu xoojiyay xasilloonida gobolka ee ururka IGAD." },
  { title: "Ergayga Gaarka ah ee UNHCR, Geeska Afrika", detail: "Wuxuu hoggaaminayay xaaladda qaxootiga Soomaalida ee gobolka oo dhan." },
];

// CONFIRM: same unsourced figures as candidate.ts (hidden in presentation mode).
const countyAchievements: SiteContent["countyAchievements"] = [
  { title: "Isku duwidda ka-jawaabta abaarta", detail: "Wuxuu hoggaamiyay dadaallo bulsho oo abaaraha lagu yareynayay Wajir 2016-2017, isagoo khasaaraha xoolaha ku dhimay 40% meelaha la beegsaday, iyadoo biyo iyo calafba si isku duwan loo qaybiyay." },
  { title: "Hindise nabadeed oo bulsho", detail: "Wuxuu aasaasay Golaha Nabadda Gobolka Wajir isagoo la kaashanaya bulshooyinka xoolo-dhaqatada ah, kana dhex-dhexaadiyay 12 khilaaf oo beelaha ah, sameeyayna hababka wada-hadal joogto ah oo 4 degmo doorasho ah." },
  { title: "Barnaamijyo gelitaanka waxbarashada", detail: "Wuxuu horseeday sanduuqyo deeq waxbarasho oo taageeray in ka badan 800 arday oo ka soo jeeda qoysaska xoolo-dhaqatada si ay u galaan dugsiyada sare iyo jaamacadaha tan iyo 2010." },
  { title: "Isku duwidda gaarsiinta caafimaadka", detail: "Wuxuu abaabulay iskaashiyo caafimaad oo adeegyada caafimaadka hooyada iyo dhallaanka gaarsiiyay 8 waadh oo fogfog, gaarana in ka badan 15,000 haween iyo carruur sannad kasta." },
  { title: "Horumarinta silsiladda qiimaha xoolaha", detail: "Wuxuu taageeray aasaasidda 3 iskaashato suuq-geynta xoolaha, isagoo hagaajiyay gelitaanka suuqa iyo qiimo cadaalad ah 2,400 qoys oo xoolo-dhaqato ah." },
  { title: "Awood-siinta dhaqaalaha dhallinyarada", detail: "Wuxuu hanuuniyay in ka badan 200 dhallinyaro reer Wajir ah xagga horumarinta ganacsiga, wuxuuna u helay 45 milyan oo shilin maalgelin ganacsi dhallinyaro gobolka oo dhan." },
];

const constituencies: SiteContent["constituencies"] = [
  { id: "wajir-north", name: "Wajir Waqooyi", note: "Mudnaanta: horumarinta suuqyada xoolaha, kaabayaasha biyaha, tababarka xirfadaha dhallinyarada. Xiriir: John Yusuf — john.yusuf@campaign.ke", population: 130070, voters: 27636, status: "verified" },
  { id: "wajir-east", name: "Wajir Bari", note: "Mudnaanta: hagaajinta xarumaha caafimaadka, waddooyin xilli kasta la maro, ballaarinta TVET. Xiriir: Fatima Hassan — f.hassan@campaign.ke", population: 112572, voters: 17517, status: "verified" },
  { id: "wajir-south", name: "Wajir Koonfur", note: "Mudnaanta: adkaysiga abaarta, xoojinta iskaashatooyinka xoolo-dhaqatada, gelitaanka waxbarashada. Xiriir: Mohamed Osman — m.osman@campaign.ke", population: 130070, voters: 27636, status: "verified" },
  { id: "wajir-west", name: "Wajir Galbeed", note: "Mudnaanta: dayactirka balliyada biyaha, xakamaynta cudurrada xoolaha, kooxaha dhaqaalaha haweenka. Xiriir: Amina Ali — amina.ali@campaign.ke", population: 91143, voters: 20400, status: "verified" },
  { id: "eldas", name: "Eldas", note: "Mudnaanta: kaabayaasha suuqyada, rugaha caafimaadka socda, golayaasha nabadda bulshada. Xiriir: Hassan Mohamed — h.mohamed@campaign.ke", population: 80805, voters: 13677, status: "verified" },
  { id: "tarbaj", name: "Tarbaj", note: "Mudnaanta: ceelasha iyo nidaamyada biyaha, dhaqaalaha xoolo-dhaqashada, deeqaha waxbarashada. Xiriir: Saada Ibrahim — s.ibrahim@campaign.ke", population: 111846, voters: 17061, status: "verified" },
];

// CONFIRM: same 2024 items as candidate.ts.
const newsItems: SiteContent["newsItems"] = [
  { id: "n1", kind: "News", title: "Affey wuxuu Wajir ka bilaabay ololaha Guddoomiyaha", date: "15 Luulyo 2024", excerpt: "Mohamed Abdi Affey wuxuu si rasmi ah ugu dhawaaqay musharraxnimadiisa Guddoomiyaha Gobolka Wajir, isagoo ballan qaaday inuu soddon sano oo khibrad qaran iyo caalami ah u adeegsado gobolkiisa hooyo.", status: "verified" },
  { id: "e1", kind: "Event", title: "Isu-soo-baxa ololaha — Magaalada Wajir", date: "2 Agoosto 2024", excerpt: "Ku soo biir isu-soo-baxa furitaanka ololaha ee Garoonka Magaalada Wajir. La kulan musharraxiinta, wax ka ogow aragtida Wajir, kuna biir dhaqdhaqaaqa. Albaabada waxaa la furayaa 9-ka subaxnimo.", status: "verified" },
  { id: "n2", kind: "News", title: "Hoggaamiyeyaal nabadeed ayaa taageeray aragtida ololaha", date: "28 Luulyo 2024", excerpt: "Isbahaysi ka kooban 12 hoggaamiye nabadeed oo bulsho oo ka kala yimid Gobolka Wajir ayaa taageeray aragtida nabadda iyo horumarka ee Mohamed Abdi Affey, iyagoo tilmaamay taariikhdiisa xallinta khilaafaadka.", status: "verified" },
  { id: "e2", kind: "Event", title: "Wada-hadal waadh — Khorof Hamar", date: "5 Agoosto 2024", excerpt: "Wada-hadal bulsho oo ka dhacaya waadhka Khorof Hamar oo ku saabsan biyaha, xoolaha iyo mudnaanta deegaanka. Wuxuu bilaabanayaa 3-da galabnimo xafiiska waadhka. Cabitaan waa la bixin doonaa.", status: "verified" },
  { id: "n3", kind: "News", title: "Isbahaysi dhallinyaro ayaa loo sameeyay taageerada ololaha", date: "1 Agoosto 2024", excerpt: "In ka badan 200 dhallinyaro reer Wajir ah ayaa aasaasay Isbahaysiga Dhallinyarada Wajir, iyagoo ballan qaaday abaabul guri-guri ah iyo gaarsiin dijitaal ah oo lixda degmo doorasho oo dhan ah.", status: "verified" },
  { id: "e3", kind: "Event", title: "Furitaanka shabakadda haweenka — Wajir Bari", date: "8 Agoosto 2024", excerpt: "Shabakadda Haweenka Wajir waxay shirkeedii ugu horreeyay ku qabanaysaa degmada doorashada Wajir Bari. Wada-hadallo ku saabsan caafimaadka, waxbarashada iyo fursadaha dhaqaale. 2-da galabnimo, Xarunta Caafimaadka Wajir Bari.", status: "verified" },
];

export const contentSo: SiteContent = {
  profile,
  storyIntro,
  storyChapters,
  timeline,
  visionIntro,
  visionPillars,
  recordVerified,
  countyAchievements,
  constituencies,
  newsItems,
};
