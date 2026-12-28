import { DeliveryZone, MenuCategoryId, MenuItem, OpeningHourDay, Review } from '../types';
import { PHOTO_ASSETS } from './assets';

export const RESTAURANT_INFO = {
  name: 'Mesopotamia',
  fullName: 'Mesopotamia Döner & Pizza Haus',
  tagline: 'Döner-Kebap · Steinofen-Pizza · Pide · Lieferservice',
  city: 'Neuhaus am Rennweg',
  region: 'Thüringer Wald · Rennsteig',
  street: 'Sonneberger Str. 28',
  zip: '98724',
  phone: '03679 700501',
  phoneClean: '03679700501',
  prepTimeMinutes: '10–15',
  deliveryTimeMinutes: '25–40',
  paymentNote: 'Barzahlung vor Ort & bei Lieferung',
  googleMapsUrl:
    'https://maps.google.com/?q=Mesopotamia+D%C3%B6ner+Sonneberger+Str.+28+98724+Neuhaus+am+Rennweg',
};

export const OPENING_HOURS: OpeningHourDay[] = [
  { dayName: 'Montag', dayIndex: 1, openTime: '10:30', closeTime: '21:00', openHour: 10, openMinute: 30, closeHour: 21, closeMinute: 0 },
  { dayName: 'Dienstag', dayIndex: 2, openTime: '10:30', closeTime: '21:00', openHour: 10, openMinute: 30, closeHour: 21, closeMinute: 0 },
  { dayName: 'Mittwoch', dayIndex: 3, openTime: '10:30', closeTime: '21:00', openHour: 10, openMinute: 30, closeHour: 21, closeMinute: 0 },
  { dayName: 'Donnerstag', dayIndex: 4, openTime: '10:30', closeTime: '21:00', openHour: 10, openMinute: 30, closeHour: 21, closeMinute: 0 },
  { dayName: 'Freitag', dayIndex: 5, openTime: '10:30', closeTime: '21:30', openHour: 10, openMinute: 30, closeHour: 21, closeMinute: 30 },
  { dayName: 'Samstag', dayIndex: 6, openTime: '11:00', closeTime: '22:00', openHour: 11, openMinute: 0, closeHour: 22, closeMinute: 0 },
  { dayName: 'Sonntag', dayIndex: 0, openTime: '15:00', closeTime: '21:30', openHour: 15, openMinute: 0, closeHour: 21, closeMinute: 30 },
];

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    area: 'Neuhaus am Rennweg (Kernstadt)',
    distanceNote: 'Direkt im Stadtgebiet',
    estimatedTime: 'ca. 20–30 Min.',
    minOrderNote: 'Ab 12,00 € · Lieferung nach Absprache',
  },
  {
    area: 'Schmalenbuche & Igelshieb',
    distanceNote: 'Ortsteile Neuhaus',
    estimatedTime: 'ca. 25–35 Min.',
    minOrderNote: 'Ab 15,00 € · Lieferung nach Absprache',
  },
  {
    area: 'Steinheid & Ernstthal am Rennsteig',
    distanceNote: 'Nachbarorte am Rennsteig',
    estimatedTime: 'ca. 30–40 Min.',
    minOrderNote: 'Ab 20,00 € · telefonisch erfragen',
  },
  {
    area: 'Lauscha & Piesau',
    distanceNote: 'Umland im Thüringer Wald',
    estimatedTime: 'ca. 35–45 Min.',
    minOrderNote: 'Ab 25,00 € · telefonisch erfragen',
  },
];

export interface MenuCategoryMeta {
  id: MenuCategoryId;
  label: string;
  subtitle: string;
  range: string;
  bannerImage?: string;
  bannerAlt?: string;
}

export const MENU_CATEGORIES: MenuCategoryMeta[] = [
  {
    id: 'all',
    label: 'Komplette Karte',
    subtitle: 'Alle Speisen & Getränke im Überblick',
    range: 'Nr. 01 – 38',
  },
  {
    id: 'doner',
    label: 'Döner, Dürüm & Lahmacun',
    subtitle: 'Frisch vom Drehspieß im krossen Sesam-Fladenbrot oder Yufka-Teig',
    range: 'Nr. 01 – 09',
    bannerImage: PHOTO_ASSETS.donerFladenbrot,
    bannerAlt: 'Frisch zubereiteter Mesopotamia Döner Kebab im knusprigen Sesam-Fladenbrot mit Kräutersoße auf Schiefer',
  },
  {
    id: 'teller',
    label: 'Tellergerichte & Schnitzel',
    subtitle: 'Herzhafte Portionen mit Pommes frites, Reis und knackigem Salat',
    range: 'Nr. 10 – 14',
    bannerImage: PHOTO_ASSETS.grillteller,
    bannerAlt: 'Großer Mesopotamia Döner-Teller mit knusprigen Pommes, gemischtem Salat, Schafskäse und hausgemachten Soßen',
  },
  {
    id: 'pizza',
    label: 'Steinofen-Pizza',
    subtitle: 'Handgezogener Teig, fruchtige Tomatensoße & Käse — in drei Größen',
    range: 'Nr. 15 – 22',
    bannerImage: PHOTO_ASSETS.steinofenPizzaPide,
    bannerAlt: 'Ofenfrische Steinofen-Pizza Mesopotamia und goldbraune Pide auf dem Holzschieber vor dem Steinofen',
  },
  {
    id: 'pide',
    label: 'Pide, Pasta & Aufläufe',
    subtitle: 'Goldbraune Pide-Schiffchen & im Steinofen überbackene Pastagerichte',
    range: 'Nr. 23 – 28',
    bannerImage: PHOTO_ASSETS.steinofenPizzaPide,
    bannerAlt: 'Türkische Pide mit Blattspinat und Hirtenkäse frisch aus dem Steinofen',
  },
  {
    id: 'salate',
    label: 'Salate & Snacks',
    subtitle: 'Marktfrische Salatteller, knuspriges Fingerfood & Beilagen',
    range: 'Nr. 29 – 34',
  },
  {
    id: 'getraenke',
    label: 'Getränke & Baklava',
    subtitle: 'Traditioneller Ayran, gekühlte Softdrinks & Pistazien-Baklava',
    range: 'Nr. 35 – 38',
    bannerImage: PHOTO_ASSETS.baklavaAyran,
    bannerAlt: 'Hausgemachte Pistazien-Baklava auf Messingteller mit gekühltem Ayran und türkischem Tee',
  },
];

export const DEFAULT_SAUCES = [
  'Knoblauchsoße (Hausgemacht)',
  'Kräutersoße',
  'Scharfe Chilisoße',
  'Sesamsoße (Tahin)',
  'Cocktail- / Currysoße',
];

export const DEFAULT_MEATS = [
  'Kalbfleisch (Drehspieß)',
  'Hähnchenfleisch',
  'Gemischt (Kalb & Hähnchen)',
  'Falafel (Vegetarisch)',
];

export const DEFAULT_SALADS = [
  'Eisbergsalat',
  'Tomaten',
  'Gurken',
  'Rotkohl',
  'Zwiebeln',
  'Milde Peperoni',
];

export const DEFAULT_EXTRAS = [
  { name: 'Weichkäse / Hirtenkäse', price: 1.0 },
  { name: 'Extra Fleischportion', price: 2.0 },
  { name: 'Jalapeños (scharf)', price: 0.8 },
  { name: 'Mit Käse überbacken', price: 1.5 },
  { name: 'Extra Soße im Becher', price: 0.8 },
];

export const ALLERGEN_LEGEND: { code: string; label: string }[] = [
  { code: 'A', label: 'Glutenhaltiges Getreide (Weizen)' },
  { code: 'C', label: 'Ei' },
  { code: 'D', label: 'Fisch' },
  { code: 'G', label: 'Milch / Laktose' },
  { code: 'H', label: 'Schalenfrüchte (Pistazien)' },
  { code: 'N', label: 'Sesamsamen' },
];

export const MENU_ITEMS: MenuItem[] = [
  // DÖNER, DÜRÜM & LAHMACUN (01–09)
  {
    id: 'doner-classic',
    number: '01',
    name: 'Mesopotamia Döner Kebab',
    category: 'doner',
    description:
      'Im warm getoasteten Sesam-Fladenbrot mit saftigem Drehspießfleisch, Eisbergsalat, Rotkohl, Tomaten, Gurken, Zwiebeln und hausgemachter Soße nach Wahl.',
    price: 6.5,
    image: PHOTO_ASSETS.donerFladenbrot,
    tag: 'Bestseller',
    meatOptions: DEFAULT_MEATS,
    sauceOptions: DEFAULT_SAUCES,
    extraOptions: DEFAULT_EXTRAS,
    allergenCodes: ['A', 'G', 'N'],
    allergens: ['Gluten (Weizen)', 'Milch/Laktose', 'Sesam'],
  },
  {
    id: 'doner-cheese',
    number: '02',
    name: 'Döner Kebab mit Weichkäse',
    category: 'doner',
    description:
      'Unser Klassiker im krossen Fladenbrot, verfeinert mit reichlich cremigem Hirtenkäse, marktfrischem Salat und Kräutern.',
    price: 7.5,
    image: PHOTO_ASSETS.donerFladenbrot,
    tag: 'Haus-Empfehlung',
    meatOptions: DEFAULT_MEATS,
    sauceOptions: DEFAULT_SAUCES,
    extraOptions: DEFAULT_EXTRAS,
    allergenCodes: ['A', 'G', 'N'],
    allergens: ['Gluten (Weizen)', 'Milch/Laktose', 'Sesam'],
  },
  {
    id: 'doner-big',
    number: '03',
    name: 'Big Döner Mesopotamia (XXL)',
    category: 'doner',
    description:
      'Großes halbes Fladenbrot mit doppelter Portion Drehspießfleisch, knackigem Salat und zweierlei Soßen nach Wahl.',
    price: 8.5,
    image: PHOTO_ASSETS.donerFladenbrot,
    tag: 'Bestseller',
    meatOptions: DEFAULT_MEATS,
    sauceOptions: DEFAULT_SAUCES,
    extraOptions: DEFAULT_EXTRAS,
    allergenCodes: ['A', 'G', 'N'],
    allergens: ['Gluten (Weizen)', 'Milch/Laktose', 'Sesam'],
  },
  {
    id: 'doner-box',
    number: '04',
    name: 'Döner-Box / Pommdöner',
    category: 'doner',
    description:
      'Knusprige Pommes frites oder frischer Salat geschichtet mit heißem Dönerfleisch und Ihrer Lieblingssoße in der Box.',
    price: 6.5,
    meatOptions: DEFAULT_MEATS,
    sauceOptions: DEFAULT_SAUCES,
    extraOptions: DEFAULT_EXTRAS,
    allergenCodes: ['G'],
    allergens: ['Milch/Laktose'],
  },
  {
    id: 'durum-classic',
    number: '05',
    name: 'Dürüm Döner (Yufka-Rolle)',
    category: 'doner',
    description:
      'Dünnes, warmes Fladenblatt straff gerollt mit zartem Kebabfleisch, gemischtem Salat, Zwiebeln und hausgemachter Soße.',
    price: 7.5,
    tag: 'Hausgemacht',
    meatOptions: DEFAULT_MEATS,
    sauceOptions: DEFAULT_SAUCES,
    extraOptions: DEFAULT_EXTRAS,
    allergenCodes: ['A', 'G'],
    allergens: ['Gluten (Weizen)', 'Milch/Laktose'],
  },
  {
    id: 'lahmacun-salat',
    number: '06',
    name: 'Lahmacun mit Salat & Soße',
    category: 'doner',
    description:
      'Traditionelle dünne türkische Pizza mit würziger Hackfleisch-Kräuter-Tomatenauflage, frisch gerollt mit Salat und Soße.',
    price: 6.5,
    sauceOptions: DEFAULT_SAUCES,
    extraOptions: DEFAULT_EXTRAS,
    allergenCodes: ['A', 'G'],
    allergens: ['Gluten (Weizen)', 'Milch/Laktose'],
  },
  {
    id: 'lahmacun-doner',
    number: '07',
    name: 'Lahmacun Spezial mit Dönerfleisch',
    category: 'doner',
    description:
      'Ofenwarme Lahmacun gefüllt mit saftigem Drehspießfleisch, knackigem Salat, Rotkohl und cremiger Knoblauch- oder Kräutersoße.',
    price: 8.5,
    tag: 'Haus-Empfehlung',
    meatOptions: DEFAULT_MEATS,
    sauceOptions: DEFAULT_SAUCES,
    extraOptions: DEFAULT_EXTRAS,
    allergenCodes: ['A', 'G'],
    allergens: ['Gluten (Weizen)', 'Milch/Laktose'],
  },
  {
    id: 'doner-veggie',
    number: '08',
    name: 'Vegetarischer Döner mit Hirtenkäse',
    category: 'doner',
    description:
      'Warm getoastetes Sesambrot gefüllt mit Hirtenkäse, Eisbergsalat, Tomaten, Gurken, Rotkohl, milden Peperoni und Kräutersoße.',
    price: 5.5,
    tag: 'Vegetarisch',
    isVegetarian: true,
    sauceOptions: DEFAULT_SAUCES,
    extraOptions: DEFAULT_EXTRAS,
    allergenCodes: ['A', 'G', 'N'],
    allergens: ['Gluten (Weizen)', 'Milch/Laktose', 'Sesam'],
  },
  {
    id: 'falafel-brot',
    number: '09',
    name: 'Falafel im Fladenbrot oder Dürüm',
    category: 'doner',
    description:
      'Frisch gebackene Kichererbsenbällchen mit Petersilie, Koriander, buntem Salat und Sesam- oder Knoblauchsoße.',
    price: 6.5,
    tag: 'Vegetarisch',
    isVegetarian: true,
    sauceOptions: DEFAULT_SAUCES,
    extraOptions: DEFAULT_EXTRAS,
    allergenCodes: ['A', 'N'],
    allergens: ['Gluten (Weizen)', 'Sesam'],
  },

  // TELLERGERICHTE & SCHNITZEL (10–14)
  {
    id: 'teller-doner-pommes',
    number: '10',
    name: 'Mesopotamia Döner-Teller',
    category: 'teller',
    description:
      'Reichlich Drehspießfleisch serviert mit knusprigen Pommes frites (oder Reis), frischem gemischtem Salat, gegrillter Peperoni, Brot und zwei Soßen.',
    price: 10.5,
    image: PHOTO_ASSETS.grillteller,
    tag: 'Bestseller',
    meatOptions: DEFAULT_MEATS,
    sauceOptions: DEFAULT_SAUCES,
    extraOptions: DEFAULT_EXTRAS,
    allergenCodes: ['A', 'G'],
    allergens: ['Gluten (Weizen)', 'Milch/Laktose'],
  },
  {
    id: 'teller-doner-ueberbacken',
    number: '11',
    name: 'Döner-Teller Überbacken (Spezial)',
    category: 'teller',
    description:
      'Saftiges Kebabfleisch auf Pommes oder Reis mit würziger Tomaten-Sahnesoße und kräftigem Gouda im Steinofen goldbraun überbacken.',
    price: 12.0,
    image: PHOTO_ASSETS.grillteller,
    tag: 'Haus-Empfehlung',
    meatOptions: DEFAULT_MEATS,
    sauceOptions: DEFAULT_SAUCES,
    extraOptions: DEFAULT_EXTRAS,
    allergenCodes: ['G'],
    allergens: ['Milch/Laktose'],
  },
  {
    id: 'teller-iskender',
    number: '12',
    name: 'Iskender Kebab nach Art des Hauses',
    category: 'teller',
    description:
      'Geröstete Fladenbrotwürfel belegt mit feinem Drehspießfleisch, aromatischer Tomaten-Buttersoße und kühlem Naturjoghurt.',
    price: 12.5,
    meatOptions: DEFAULT_MEATS,
    sauceOptions: DEFAULT_SAUCES,
    allergenCodes: ['A', 'G'],
    allergens: ['Gluten (Weizen)', 'Milch/Laktose'],
  },
  {
    id: 'teller-falafel',
    number: '13',
    name: 'Falafel-Teller mit Salat & Pommes',
    category: 'teller',
    description:
      'Sechs knusprige Falafelbällchen mit gemischtem Salat, Oliven, Hirtenkäse, Pommes frites und Sesam- oder Knoblauchsoße.',
    price: 9.5,
    tag: 'Vegetarisch',
    isVegetarian: true,
    sauceOptions: DEFAULT_SAUCES,
    allergenCodes: ['G', 'N'],
    allergens: ['Milch/Laktose', 'Sesam'],
  },
  {
    id: 'schnitzel-wiener',
    number: '14',
    name: 'Schnitzel Wiener Art mit Pommes',
    category: 'teller',
    description:
      'Goldgelb paniertes Schnitzel mit Zitronenspalte, knusprigen Pommes frites und gemischtem Beilagensalat.',
    price: 10.0,
    allergenCodes: ['A', 'C'],
    allergens: ['Gluten (Weizen)', 'Ei'],
  },

  // STEINOFEN-PIZZA (15–22)
  {
    id: 'pizza-margherita',
    number: '15',
    name: 'Pizza Margherita',
    category: 'pizza',
    description:
      'Fruchtige Tomatensoße, schmelzender Mozzarella-Gouda-Mix und aromatischer Oregano aus dem heißen Steinofen.',
    price: 7.0,
    tag: 'Vegetarisch',
    isVegetarian: true,
    sizes: [
      { name: 'normal', label: 'Normal (Ø 26 cm)', shortLabel: 'Ø 26', price: 7.0 },
      { name: 'gross', label: 'Groß (Ø 30 cm)', shortLabel: 'Ø 30', price: 9.0 },
      { name: 'familie', label: 'Familie (45 × 32 cm)', shortLabel: 'Familie', price: 15.5 },
    ],
    allergenCodes: ['A', 'G'],
    allergens: ['Gluten (Weizen)', 'Milch/Laktose'],
  },
  {
    id: 'pizza-salami',
    number: '16',
    name: 'Pizza Salami',
    category: 'pizza',
    description: 'Würzige Tomatensoße, edler Käse und reichlich feine Rindersalami.',
    price: 8.5,
    sizes: [
      { name: 'normal', label: 'Normal (Ø 26 cm)', shortLabel: 'Ø 26', price: 8.5 },
      { name: 'gross', label: 'Groß (Ø 30 cm)', shortLabel: 'Ø 30', price: 10.5 },
      { name: 'familie', label: 'Familie (45 × 32 cm)', shortLabel: 'Familie', price: 18.0 },
    ],
    allergenCodes: ['A', 'G'],
    allergens: ['Gluten (Weizen)', 'Milch/Laktose'],
  },
  {
    id: 'pizza-prosciutto',
    number: '17',
    name: 'Pizza Prosciutto',
    category: 'pizza',
    description: 'Mit aromatischer Tomatensoße, saftigem Putenschinken und goldgeschmolzenem Käse.',
    price: 8.5,
    sizes: [
      { name: 'normal', label: 'Normal (Ø 26 cm)', shortLabel: 'Ø 26', price: 8.5 },
      { name: 'gross', label: 'Groß (Ø 30 cm)', shortLabel: 'Ø 30', price: 10.5 },
      { name: 'familie', label: 'Familie (45 × 32 cm)', shortLabel: 'Familie', price: 18.0 },
    ],
    allergenCodes: ['A', 'G'],
    allergens: ['Gluten (Weizen)', 'Milch/Laktose'],
  },
  {
    id: 'pizza-funghi',
    number: '18',
    name: 'Pizza Funghi',
    category: 'pizza',
    description: 'Frische geschnittene Champignons auf fruchtiger Tomatensoße mit geschmolzenem Käse und Oregano.',
    price: 8.0,
    tag: 'Vegetarisch',
    isVegetarian: true,
    sizes: [
      { name: 'normal', label: 'Normal (Ø 26 cm)', shortLabel: 'Ø 26', price: 8.0 },
      { name: 'gross', label: 'Groß (Ø 30 cm)', shortLabel: 'Ø 30', price: 10.0 },
      { name: 'familie', label: 'Familie (45 × 32 cm)', shortLabel: 'Familie', price: 17.5 },
    ],
    allergenCodes: ['A', 'G'],
    allergens: ['Gluten (Weizen)', 'Milch/Laktose'],
  },
  {
    id: 'pizza-tonno',
    number: '19',
    name: 'Pizza Tonno e Cipolla',
    category: 'pizza',
    description: 'Saftiger Thunfisch, frische rote Zwiebelringe, Tomatensoße und feiner Käse.',
    price: 9.0,
    sizes: [
      { name: 'normal', label: 'Normal (Ø 26 cm)', shortLabel: 'Ø 26', price: 9.0 },
      { name: 'gross', label: 'Groß (Ø 30 cm)', shortLabel: 'Ø 30', price: 11.5 },
      { name: 'familie', label: 'Familie (45 × 32 cm)', shortLabel: 'Familie', price: 19.0 },
    ],
    allergenCodes: ['A', 'D', 'G'],
    allergens: ['Gluten (Weizen)', 'Fisch', 'Milch/Laktose'],
  },
  {
    id: 'pizza-sucuk',
    number: '20',
    name: 'Pizza Sucuk',
    category: 'pizza',
    description:
      'Kräftige türkische Knoblauchwurst (Sucuk), rote Paprika, milde Peperoni, Tomatensoße und Käse.',
    price: 9.5,
    tag: 'Scharf',
    sizes: [
      { name: 'normal', label: 'Normal (Ø 26 cm)', shortLabel: 'Ø 26', price: 9.5 },
      { name: 'gross', label: 'Groß (Ø 30 cm)', shortLabel: 'Ø 30', price: 12.0 },
      { name: 'familie', label: 'Familie (45 × 32 cm)', shortLabel: 'Familie', price: 19.5 },
    ],
    allergenCodes: ['A', 'G'],
    allergens: ['Gluten (Weizen)', 'Milch/Laktose'],
  },
  {
    id: 'pizza-mesopotamia',
    number: '21',
    name: 'Pizza Mesopotamia Spezial',
    category: 'pizza',
    description:
      'Unsere Haus-Pizza mit zartem Dönerfleisch, roten Zwiebeln, milden Peperoni, Mozzarella und einem Schuss hausgemachter Knoblauchsoße.',
    price: 9.5,
    image: PHOTO_ASSETS.steinofenPizzaPide,
    tag: 'Bestseller',
    sizes: [
      { name: 'normal', label: 'Normal (Ø 26 cm)', shortLabel: 'Ø 26', price: 9.5 },
      { name: 'gross', label: 'Groß (Ø 30 cm)', shortLabel: 'Ø 30', price: 12.0 },
      { name: 'familie', label: 'Familie (45 × 32 cm)', shortLabel: 'Familie', price: 20.0 },
    ],
    allergenCodes: ['A', 'G'],
    allergens: ['Gluten (Weizen)', 'Milch/Laktose'],
  },
  {
    id: 'pizza-calzone',
    number: '22',
    name: 'Calzone Mesopotamia (Gefüllt)',
    category: 'pizza',
    description:
      'Zugeklappte Teigtasche aus dem Steinofen, gefüllt mit Drehspießfleisch, Champignons, Zwiebeln, Tomatensoße und viel Käse.',
    price: 9.5,
    tag: 'Haus-Empfehlung',
    allergenCodes: ['A', 'G'],
    allergens: ['Gluten (Weizen)', 'Milch/Laktose'],
  },

  // PIDE, PASTA & AUFLÄUFE (23–28)
  {
    id: 'pide-kaese',
    number: '23',
    name: 'Pide mit Käse',
    category: 'pide',
    description: 'Knusprig-fluffiges Hefeteig-Schiffchen aus dem Steinofen mit goldgeschmolzenem Gouda und Hirtenkäse.',
    price: 7.5,
    tag: 'Vegetarisch',
    isVegetarian: true,
    allergenCodes: ['A', 'G'],
    allergens: ['Gluten (Weizen)', 'Milch/Laktose'],
  },
  {
    id: 'pide-spinat-kaese',
    number: '24',
    name: 'Pide mit Spinat & Weichkäse',
    category: 'pide',
    description: 'Frisch gebackene Pide gefüllt mit gewürztem Blattspinat und cremigem Hirtenkäse.',
    price: 8.5,
    image: PHOTO_ASSETS.steinofenPizzaPide,
    tag: 'Vegetarisch',
    isVegetarian: true,
    allergenCodes: ['A', 'G'],
    allergens: ['Gluten (Weizen)', 'Milch/Laktose'],
  },
  {
    id: 'pide-doner',
    number: '25',
    name: 'Pide mit Dönerfleisch & Käse',
    category: 'pide',
    description: 'Reichlich belegt mit saftigem Drehspießfleisch und geschmolzenem Käse, knusprig gebacken.',
    price: 9.0,
    tag: 'Bestseller',
    allergenCodes: ['A', 'G'],
    allergens: ['Gluten (Weizen)', 'Milch/Laktose'],
  },
  {
    id: 'pide-sucuk',
    number: '26',
    name: 'Pide Sucuk mit Käse & Ei',
    category: 'pide',
    description: 'Würzige türkische Knoblauchwurst, geschmolzener Käse und frisch gebackenes Ei.',
    price: 9.5,
    tag: 'Scharf',
    allergenCodes: ['A', 'C', 'G'],
    allergens: ['Gluten (Weizen)', 'Ei', 'Milch/Laktose'],
  },
  {
    id: 'pasta-rigatoni-al-forno',
    number: '27',
    name: 'Rigatoni al Forno (Überbacken)',
    category: 'pide',
    description: 'Röhrennudeln in kräftiger Tomaten-Sahnesoße mit Dönerfleisch oder Champignons und Käse im Ofen überbacken.',
    price: 9.5,
    allergenCodes: ['A', 'G'],
    allergens: ['Gluten (Weizen)', 'Milch/Laktose'],
  },
  {
    id: 'pasta-tortellini-panna',
    number: '28',
    name: 'Tortellini alla Panna (Überbacken)',
    category: 'pide',
    description: 'Gefüllte Tortellini in feiner Schinken-Sahnesoße mit geschmolzenem Gouda gratiniert.',
    price: 9.5,
    allergenCodes: ['A', 'C', 'G'],
    allergens: ['Gluten (Weizen)', 'Ei', 'Milch/Laktose'],
  },

  // SALATE & SNACKS (29–34)
  {
    id: 'salat-gemischt',
    number: '29',
    name: 'Gemischter Salat',
    category: 'salate',
    description: 'Knackiger Eisbergsalat, Tomaten, Gurken, Rotkohl, Mais und Zwiebeln mit Dressing nach Wahl.',
    price: 6.0,
    tag: 'Vegetarisch',
    isVegetarian: true,
    sauceOptions: DEFAULT_SAUCES,
    allergenCodes: ['G'],
    allergens: ['Milch/Laktose'],
  },
  {
    id: 'salat-bauern',
    number: '30',
    name: 'Bauernsalat mit Oliven & Hirtenkäse',
    category: 'salate',
    description: 'Marktfrischer Salat mit Kalamata-Oliven, milden Peperoni, Hirtenkäse, roten Zwiebeln und Olivenöl-Kräuter-Dressing.',
    price: 7.5,
    tag: 'Vegetarisch',
    isVegetarian: true,
    sauceOptions: DEFAULT_SAUCES,
    allergenCodes: ['G'],
    allergens: ['Milch/Laktose'],
  },
  {
    id: 'salat-doner',
    number: '31',
    name: 'Großer Döner-Salat Mesopotamia',
    category: 'salate',
    description: 'Frischer Salatteller getoppt mit warmem Drehspießfleisch, Weichkäse und hausgemachtem Knoblauch-Kräuter-Dressing.',
    price: 8.5,
    tag: 'Haus-Empfehlung',
    meatOptions: DEFAULT_MEATS,
    sauceOptions: DEFAULT_SAUCES,
    allergenCodes: ['G'],
    allergens: ['Milch/Laktose'],
  },
  {
    id: 'snack-pommes',
    number: '32',
    name: 'Portion Pommes Frites (Groß)',
    category: 'salate',
    description: 'Goldbraun und kross frittiert mit Gewürzsalz, auf Wunsch mit Ketchup oder Mayonnaise.',
    price: 4.0,
    tag: 'Vegetarisch',
    isVegetarian: true,
    allergenCodes: [],
    allergens: [],
  },
  {
    id: 'snack-sigara-borek',
    number: '33',
    name: 'Sigara Börek (5 Stück)',
    category: 'salate',
    description: 'Knusprige Yufka-Teigröllchen gefüllt mit Weichkäse und Petersilie, dazu hausgemachter Knoblauch-Dip.',
    price: 5.5,
    tag: 'Vegetarisch',
    isVegetarian: true,
    allergenCodes: ['A', 'G'],
    allergens: ['Gluten (Weizen)', 'Milch/Laktose'],
  },
  {
    id: 'snack-nuggets',
    number: '34',
    name: 'Chicken Nuggets (8 Stück) mit Pommes',
    category: 'salate',
    description: 'Knusprige Hähnchenbrust-Nuggets mit goldgelben Pommes frites und Dip nach Wahl.',
    price: 7.5,
    allergenCodes: ['A'],
    allergens: ['Gluten (Weizen)'],
  },

  // GETRÄNKE & BAKLAVA (35–38)
  {
    id: 'getraenk-ayran',
    number: '35',
    name: 'Original Türkischer Ayran (0,25 l)',
    category: 'getraenke',
    description: 'Eiskaltes, leicht gesalzenes Joghurtgetränk — der klassische Begleiter zu Döner und Pide.',
    price: 2.0,
    image: PHOTO_ASSETS.baklavaAyran,
    tag: 'Bestseller',
    isVegetarian: true,
    allergenCodes: ['G'],
    allergens: ['Milch/Laktose'],
  },
  {
    id: 'getraenk-uludag',
    number: '36',
    name: 'Uludağ Gazoz (0,33 l)',
    category: 'getraenke',
    description: 'Erfrischende türkische Kult-Limonade mit feiner Zitrusnote, gut gekühlt.',
    price: 2.5,
    isVegetarian: true,
    allergenCodes: [],
    allergens: [],
  },
  {
    id: 'getraenk-cola',
    number: '37',
    name: 'Coca-Cola / Fanta / Mezzo Mix (0,33 l)',
    category: 'getraenke',
    description: 'Gekühlte Erfrischungsgetränke in der Dose (zzgl. Pfand).',
    price: 2.5,
    isVegetarian: true,
    allergenCodes: [],
    allergens: [],
  },
  {
    id: 'dessert-baklava',
    number: '38',
    name: 'Hausgemachte Pistazien-Baklava (4 Stück)',
    category: 'getraenke',
    description: 'Hauchdünne, goldbraune Blätterteigschichten gefüllt mit grünen Pistazien in leichtem Honig-Zuckersirup.',
    price: 4.5,
    image: PHOTO_ASSETS.baklavaAyran,
    tag: 'Hausgemacht',
    isVegetarian: true,
    allergenCodes: ['A', 'G', 'H'],
    allergens: ['Gluten (Weizen)', 'Milch/Laktose', 'Pistazien'],
  },
];

export const SIGNATURE_HIGHLIGHTS = [
  {
    id: 'doner-classic',
    menuItem: MENU_ITEMS[0],
    kicker: 'Nr. 01 · Unser Meistbestellter',
    title: 'Mesopotamia Döner im Sesambrot',
    caption:
      'Unser ganzer Stolz: Knusprig getoastetes Brot, frisch vom Spieß geschnitten, knackiger Salat und unsere hausgemachte Knoblauchsoße.',
    defaultQuickConfig: {
      meat: 'Kalbfleisch (Drehspieß)',
      sauces: ['Knoblauchsoße (Hausgemacht)'],
    },
    image: PHOTO_ASSETS.donerFladenbrot,
    alt: 'Mesopotamia Döner Kebab im knusprigen Sesamfladenbrot mit frischem Salat, Hirtenkäse und Knoblauchsoße',
  },
  {
    id: 'pizza-mesopotamia',
    menuItem: MENU_ITEMS[20],
    kicker: 'Nr. 21 · Aus dem heißen Steinofen',
    title: 'Pizza Mesopotamia Spezial',
    caption:
      'Für viele Stammgäste der Favorit am Abend: Krosser Steinofenboden, zartes Dönerfleisch, rote Zwiebeln, Peperoni und ein Schuss Knoblauchsoße.',
    defaultQuickConfig: {
      size: MENU_ITEMS[20].sizes?.[1], // Groß Ø 30 cm
    },
    image: PHOTO_ASSETS.steinofenPizzaPide,
    alt: 'Ofenfrische Steinofen-Pizza Mesopotamia neben goldbrauner Spinat-Pide direkt vor dem Steinofen',
  },
  {
    id: 'teller-doner-pommes',
    menuItem: MENU_ITEMS[9],
    kicker: 'Nr. 10 · Macht garantiert satt',
    title: 'Mesopotamia Döner-Teller',
    caption:
      'Ideal nach der Schicht oder einer Tour am Rennsteig: Reichlich Fleisch, krosse Pommes, bunter Salat mit Hirtenkäse, Brot und zwei Soßen.',
    defaultQuickConfig: {
      meat: 'Kalbfleisch (Drehspieß)',
      sauces: ['Knoblauchsoße (Hausgemacht)', 'Kräutersoße'],
    },
    image: PHOTO_ASSETS.grillteller,
    alt: 'Großer Mesopotamia Döner-Teller mit knusprigen Pommes, gemischtem Salat, gegrillter Peperoni und zwei hausgemachten Soßen',
  },
];

export interface HostBundle {
  id: string;
  occasion: string;
  title: string;
  description: string;
  items: {
    menuItemId: string;
    quantity: number;
    sizeName?: string;
    meat?: string;
    sauces?: string[];
  }[];
  totalPrice: number;
}

export const HOST_BUNDLES: HostBundle[] = [
  {
    id: 'bundle-mittag',
    occasion: 'Schnelle Mittagspause',
    title: 'Dürüm Döner + eiskalter Ayran',
    description: 'Nr. 05 Dürüm (Kalbfleisch, Knoblauchsoße) mit Nr. 35 Original Ayran — in 10 Minuten abholbereit.',
    items: [
      {
        menuItemId: 'durum-classic',
        quantity: 1,
        meat: 'Kalbfleisch (Drehspieß)',
        sauces: ['Knoblauchsoße (Hausgemacht)'],
      },
      { menuItemId: 'getraenk-ayran', quantity: 1 },
    ],
    totalPrice: 9.5,
  },
  {
    id: 'bundle-feierabend',
    occasion: 'Feierabend zu zweit',
    title: '2× Mesopotamia Döner + Große Pommes',
    description: 'Zweimal unser Klassiker Nr. 01 mit Knoblauch- & Kräutersoße plus Nr. 32 knusprige Pommes zum Teilen.',
    items: [
      {
        menuItemId: 'doner-classic',
        quantity: 2,
        meat: 'Kalbfleisch (Drehspieß)',
        sauces: ['Knoblauchsoße (Hausgemacht)', 'Kräutersoße'],
      },
      { menuItemId: 'snack-pommes', quantity: 1 },
    ],
    totalPrice: 17.0,
  },
  {
    id: 'bundle-familie',
    occasion: 'Für Familie & Freunde',
    title: 'Familien-Pizza Mesopotamia + Baklava',
    description: 'Riesige Steinofen-Pizza Nr. 21 (45 × 32 cm) und Nr. 38 hausgemachte Pistazien-Baklava (4 Stück) zum Abschluss.',
    items: [
      {
        menuItemId: 'pizza-mesopotamia',
        quantity: 1,
        sizeName: 'familie',
      },
      { menuItemId: 'dessert-baklava', quantity: 1 },
    ],
    totalPrice: 24.5,
  },
];

export const CART_UPSELL_IDS = ['getraenk-ayran', 'snack-pommes', 'dessert-baklava'] as const;

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Marco S.',
    origin: 'Neuhaus am Rennweg',
    text: 'Der beste Döner weit und breit. Das Brot kommt schön kross aus dem Kontaktgrill, das Fleisch ist würzig und die Knoblauchsoße schmeckt wirklich hausgemacht.',
    favoriteDish: 'Nr. 01 Döner Kebab & Nr. 21 Pizza Mesopotamia',
  },
  {
    id: 'rev-2',
    author: 'Florian K.',
    origin: 'Rennsteig-Wanderer',
    text: 'Nach einer langen Tour auf dem Rennsteig genau das Richtige. Riesige Portionen beim Döner-Teller, freundliche Bedienung und in zehn Minuten dampfend auf dem Tisch.',
    favoriteDish: 'Nr. 10 Mesopotamia Döner-Teller',
  },
  {
    id: 'rev-3',
    author: 'Sabine W.',
    origin: 'Schmalenbuche',
    text: 'Wir rufen abends kurz an und holen zehn Minuten später ab oder lassen liefern. Die Steinofen-Pizza hat einen herrlich knusprigen Boden und wird nie an Belag gespart.',
    favoriteDish: 'Nr. 15 Margherita & Nr. 24 Spinat-Pide',
  },
];
