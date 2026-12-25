export const BUSINESS = {
  name: 'TEKSAKA',
  type: 'Autoservisas',
  city: 'Kaunas',
  address: 'Partizanų g. 27, Kaunas',
  streetAddress: 'Partizanų g. 27',
  phoneDisplay: '+370 614 38383',
  phoneHref: 'tel:+37061438383',
  hoursShort: 'I–V 09:00–18:00',
  hoursDetail: 'Pirmadienis – Penktadienis: 09:00–18:00',
  weekendNote: 'Šeštadienis – Sekmadienis: nedirbame',
  googleReviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=TEKSAKA+Partizan%C5%B3+g.+27+Kaunas',
  googleDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Partizan%C5%B3+g.+27,+Kaunas,+Lithuania',
  googleMapEmbedUrl:
    'https://maps.google.com/maps?q=Partizan%C5%B3%20g.%2027,%20Kaunas&t=&z=15&ie=UTF8&iwloc=&output=embed',
} as const;

export const IMAGES = {
  heroWorkshop: '/src/assets/images/hero_workshop_1798197472987.jpg',
  aboutWorkshop: '/src/assets/images/about_workshop_1798197473545.jpg',
  diagnostics: '/src/assets/images/service_diagnostics_1798197473210.jpg',
  engine: '/src/assets/images/service_engine_1798197474821.jpg',
  brakes: '/src/assets/images/service_brakes_1798197476145.jpg',
  oil: '/src/assets/images/service_oil_1798197474500.jpg',
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Pradžia', href: '#pradzia' },
  { label: 'Paslaugos', href: '#paslaugos' },
  { label: 'Apie mus', href: '#apie-mus' },
  { label: 'Kodėl mes', href: '#kodel-mes' },
  { label: 'Kontaktai', href: '#kontaktai' },
];

export type ServiceVisualType = 'photo' | 'maintenance-svg' | 'chassis-svg';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  proposedScope: string[];
  visualType: ServiceVisualType;
  image?: string;
  imageAlt?: string;
  iconKey: 'cpu' | 'gauge' | 'clipboard' | 'droplet' | 'git-branch' | 'disc';
  spanWide?: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'diagnostika',
    index: '01',
    title: 'Automobilių diagnostika',
    shortDescription:
      'Elektroninių sistemų patikra, klaidų nuskaitymas ir tikslios gedimo priežasties nustatymas.',
    fullDescription:
      'Preliminarus aprašymas: atliekama kompiuterinė ir vizualinė automobilio elektroninių sistemų patikra. Tikslus gedimo priežasties nustatymas leidžia išvengti bereikalingo detalių keitimo ir aiškiai suplanuoti reikalingus remonto darbus.',
    proposedScope: [
      'Valdymo blokų klaidų nuskaitymas ir analizė',
      'Jutiklių bei realaus laiko parametrų patikra',
      'Elektros grandinių ir maitinimo elementų tikrinimas',
      'Aiški išvada ir tolimesnių veiksmų aptarimas',
    ],
    visualType: 'photo',
    image: IMAGES.diagnostics,
    imageAlt:
      'Ilustracinė nuotrauka: specialistas naudoja automobilio elektroninės diagnostikos planšetę salone',
    iconKey: 'cpu',
    spanWide: true,
  },
  {
    id: 'variklio-remontas',
    index: '02',
    title: 'Variklio remontas',
    shortDescription:
      'Variklio gedimų paieška, mazgų atstatymas ir sandarumo problemų šalinimas įvairių markių automobiliams.',
    fullDescription:
      'Preliminarus aprašymas: diagnozuojame ir šaliname mechaninius bei su degimo ar aušinimo sistemomis susijusius variklio gedimus. Prieš pradedant darbus aptariame nustatytą būklę ir reikalingas dalis.',
    proposedScope: [
      'Variklio darbo sutrikimų ir pašalinių garsų įvertinimas',
      'Aušinimo, įsiurbimo ir kuro sistemos patikra',
      'Alyvos ar aušinimo skysčio nuotėkių šalinimas',
      'Pavaros diržų, tarpinių ir susidėvėjusių mazgų keitimas',
    ],
    visualType: 'photo',
    image: IMAGES.engine,
    imageAlt:
      'Ilustracinė nuotrauka: modernaus benzininio variklio skyrius su aliuminio mazgais dirbtuvėse',
    iconKey: 'gauge',
  },
  {
    id: 'technine-prieziura',
    index: '03',
    title: 'Techninė priežiūra',
    shortDescription:
      'Planinė automobilio patikra prieš sezoną, kelionę ar techninę apžiūrą.',
    fullDescription:
      'Preliminarus aprašymas: reguliari techninė priežiūra padeda palaikyti patikimą automobilio eksploataciją ir pastebėti nusidėvėjimą dar prieš atsirandant rimtesniems gedimams.',
    proposedScope: [
      'Techninių skysčių lygio ir būklės patikra',
      'Diržų, žarnų, apšvietimo ir akumuliatoriaus įvertinimas',
      'Sezoninis paruošimas šaltajam arba šiltajam laikotarpiui',
      'Rekomendacijų sąrašas būsimiems priežiūros darbams',
    ],
    visualType: 'maintenance-svg',
    iconKey: 'clipboard',
  },
  {
    id: 'alyvos-ir-filtru-keitimas',
    index: '04',
    title: 'Alyvos ir filtrų keitimas',
    shortDescription:
      'Variklio alyvos, oro, salono ir kuro filtrų keitimas pagal automobilio reikalavimus.',
    fullDescription:
      'Preliminarus aprašymas: atliekamas savalaikis alyvos ir filtrų keitimas, parenkant techninius reikalavimus atitinkančias medžiagas. Tai viena svarbiausių priemonių variklio ilgaamžiškumui palaikyti.',
    proposedScope: [
      'Variklio alyvos ir alyvos filtro keitimas',
      'Oro, salono ir kuro filtrų patikra bei keitimas',
      'Variklio skyriaus vizualinis įvertinimas aptarnavimo metu',
      'Techninės priežiūros intervalo atnaujinimas',
    ],
    visualType: 'photo',
    image: IMAGES.oil,
    imageAlt:
      'Ilustracinė nuotrauka: šviežios sintetinės variklio alyvos pylimas į automobilio variklį',
    iconKey: 'droplet',
  },
  {
    id: 'vaziuokles-remontas',
    index: '05',
    title: 'Važiuoklės remontas',
    shortDescription:
      'Pakabos elementų, šarnyrų, sailentblokų, amortizatorių ir vairo mechanizmo patikra bei remontas.',
    fullDescription:
      'Preliminarus aprašymas: tiksliai įvertiname pakabos mazgų laisvumą ir nusidėvėjimą, kad automobilis kelyje išliktų stabilus, tylus ir saugus kasdienėje eksploatacijoje.',
    proposedScope: [
      'Pakabos mazgų ir amortizatorių būklės patikra',
      'Svirtų, sailentblokų, traukių ir šarnyrų keitimas',
      'Ratų guolių ir pusašių įvertinimas',
      'Pašalinių bildesių ir vibracijos šaltinio nustatymas',
    ],
    visualType: 'chassis-svg',
    iconKey: 'git-branch',
  },
  {
    id: 'stabdziu-sistemos-remontas',
    index: '06',
    title: 'Stabdžių sistemos remontas',
    shortDescription:
      'Stabdžių trinkelių, diskų, suportų ir stabdžių skysčio patikra bei keitimas.',
    fullDescription:
      'Preliminarus aprašymas: stabdžių sistemos techninė būklė tiesiogiai lemia saugumą kelyje. Atliekame stabdžių elementų matavimą, valymą, sutepimą ir susidėvėjusių detalių keitimą.',
    proposedScope: [
      'Stabdžių trinkelių ir diskų nusidėvėjimo patikra',
      'Suportų veikimo tikrinimas, valymas ir priežiūra',
      'Stabdžių vamzdelių ir žarnelių sandarumo įvertinimas',
      'Stabdžių skysčio būklės patikra ir keitimas',
    ],
    visualType: 'photo',
    image: IMAGES.brakes,
    imageAlt:
      'Ilustracinė nuotrauka: ventiliuojamas stabdžių diskas, suportas ir pakabos mazgai ant keltuvo',
    iconKey: 'disc',
    spanWide: true,
  },
];

export interface FeatureItem {
  number: string;
  title: string;
  description: string;
  iconKey: 'wrench' | 'message' | 'car' | 'shield';
}

export const WHY_CHOOSE_US: FeatureItem[] = [
  {
    number: '01',
    title: 'Patyrę specialistai',
    description:
      'Kruopštus požiūris į mechaninius ir elektroninius gedimus. Ypatingą dėmesį ir sukauptą patirtį skiriame švediškų automobilių specifikai.',
    iconKey: 'wrench',
  },
  {
    number: '02',
    title: 'Aiški komunikacija',
    description:
      'Prieš pradedant darbus paprastai ir aiškiai paaiškiname rastas problemas, galimus sprendimus bei planuojamus veiksmus.',
    iconKey: 'message',
  },
  {
    number: '03',
    title: 'Įvairių markių automobiliai',
    description:
      'Aptarnaujame įvairių gamintojų lengvuosius automobilius – nuo kasdienės priežiūros iki sudėtingesnių remonto darbų.',
    iconKey: 'car',
  },
  {
    number: '04',
    title: 'Dėmesys remonto kokybei',
    description:
      'Dirbame tvarkingai ir atsakingai, atsižvelgdami į automobilio konstrukciją, techninius reikalavimus ir saugų rezultatą.',
    iconKey: 'shield',
  },
];
