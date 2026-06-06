/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { NavLink, PillarDetail, ProduceItem, FarmStandard } from './types';

export const navigationLinks: NavLink[] = [
  { label: 'Home', labelNe: 'गृहपृष्ठ', href: '#home' },
  { label: 'Our Story', labelNe: 'हाम्रो कथा', href: '#our-story' },
  { label: 'Produce Catalog', labelNe: 'उत्पादन सूची', href: '#catalog' },
  { label: 'Quality Standards', labelNe: 'गुणस्तर मानक', href: '#standards' },
  { label: 'Contact Us', labelNe: 'सम्पर्क गर्नुहोस्', href: '#contact' },
];

export const farmPillars: PillarDetail[] = [
  {
    title: 'Sustainable Agriculture',
    titleNe: 'दिगो कृषि प्रणाली',
    description: 'Protecting and nurturing the Kathmandu Valley soils through active crop rotation, rich natural forest-compost blends, and dynamic groundwater reuse with zero synthetic run-off.',
    descriptionNe: 'माटोको उर्वराशक्ति सुधार, पूर्ण प्राकृतिक कम्पोष्ट मलको प्रयोग र रासायनिक मुक्त दिगो कृषिद्वारा काठमाडौँ उपत्यकाको भूमिलाई प्रवर्द्धन गर्ने।',
    iconName: 'Sprout',
  },
  {
    title: 'Precision Harvesting',
    titleNe: 'सही समयको संकलन',
    description: 'Crops are hand-harvested at the exact hour of peak nutrient density and packed instantly in controlled humidity levels to arrest moisture and vitamin loss.',
    descriptionNe: 'उच्च पौष्टिकता रहिरहने उपयुक्त समयमा सावधानीपूर्वक हातैले टिपिने र ताजगी कायमै राख्न तुरुन्त प्याकेजिङ गरिने।',
    iconName: 'Activity',
  },
  {
    title: 'Local Community First',
    titleNe: 'स्थानीय समुदायलाई प्राथमिकता',
    description: 'We run direct supply chains across the region, guaranteeing Kathmandu supermarkets, premium hotels, and resident vendors get food within hours of harvest.',
    descriptionNe: 'प्रत्यक्ष आपूर्ति प्रणालीद्वारा स्थानीय बजार, सुपरमार्केट र होटलहरूमा ताजा टिपिएको केही घण्टाभित्रै पुर्‍याइने।',
    iconName: 'Users',
  },
];

export const produceCatalog: ProduceItem[] = [
  {
    id: 'p1',
    name: 'Organic Crisp Romaine',
    nameNe: 'प्राङ्गारिक क्रिस्प रोमेन लसुन',
    category: 'Leafy Greens',
    categoryNe: 'हरियो सागपात',
    imageUrl: '/src/assets/images/crisp_romaine_lettuce_1780732391347.png',
    status: 'In Season',
    statusNe: 'अहिले उपलब्ध छ',
    harvestCycle: 'Harvested: Every Monday & Thursday',
    harvestCycleNe: 'संकलन: प्रत्येक सोमबार र बिहीबार',
    description: 'Grown carefully in high-standard climate controlled structures. Sweet, exceptionally crisp, and loaded with vital hydration and vitamins.',
    descriptionNe: 'उच्च-स्तरीय जलवायु अनुकूलित ग्रीनहाउस संरचनामा सावधानीपूर्वक उमारिएको। गुलियो, असाधारण रूपमा कुरकुरा र स्वास्थ्यकर भिटामिनहरूले भरिएको।',
    nutrients: ['Vitamin A', 'Vitamin K', 'Folate', 'Fiber'],
    nutrientsNe: ['भिटामिन ए', 'भिटामिन के', 'फोलेट', 'फाइबर'],
  },
  {
    id: 'p2',
    name: 'Heirloom Vine Tomatoes',
    nameNe: 'विशेष उन्नत गोलभेडा',
    category: 'Seasonal Specialities',
    categoryNe: 'मौसमी विशेष',
    imageUrl: 'https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&q=80&w=600',
    status: 'In Season',
    statusNe: 'अहिले उपलब्ध छ',
    harvestCycle: 'Harvested: Daily at Dawn',
    harvestCycleNe: 'संकलन: प्रत्येक दिन एकाबिहानै',
    description: 'Packed with rich sun-sweetened lycopene, our vine-ripened tomatoes have the exact juicy acidity and plump skin of organic heritage seeds.',
    descriptionNe: 'लाइकोपिनयुक्त बोटमै पाकेका हाम्रा गोलभेडाहरूमा अर्ग्यानिक रैथाने बीउको वास्तविक रसिलो स्वाद र प्राकृतिक अमिलोपन पाइन्छ।',
    nutrients: ['Lycopene', 'Vitamin C', 'Potassium', 'Antioxidants'],
    nutrientsNe: ['लाइकोपिन', 'भिटामिन सी', 'पोटासियम', 'एन्टिअक्सिडेन्ट'],
  },
  {
    id: 'p3',
    name: 'Sweet Root Carrots',
    nameNe: 'गुलियो गाजर',
    category: 'Root Crops',
    categoryNe: 'जरायुक्त तरकारी',
    imageUrl: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&q=80&w=600',
    status: 'In Season',
    statusNe: 'अहिले उपलब्ध छ',
    harvestCycle: 'Harvested: Every Tuesday & Friday',
    harvestCycleNe: 'संकलन: प्रत्येक मंगलबार र शुक्रबार',
    description: 'Dug up from sandy-loam soils of Tarkeshwor. They have a sweet snap, vibrant golden hue, and concentrated beta-carotene goodness.',
    descriptionNe: 'तारकेश्वरको बलौटे दोमट माटोबाट खनिएका। यिनमा मीठो स्वाद, जीवन्त सुनौलो रङ्ग, र अत्यधिक बिटा-क्यारोटिनको गुण हुन्छ।',
    nutrients: ['Beta-Carotene', 'Vitamin K1', 'B6', 'Lutein'],
    nutrientsNe: ['बिटा-क्यारोटिन', 'भिटामिन के१', 'भिटामिन बी६', 'ल्युटिन'],
  },
  {
    id: 'p4',
    name: 'Tarkeshwor Rayo ko Saag',
    nameNe: 'तारकेश्वर रायोको साग',
    category: 'Leafy Greens',
    categoryNe: 'हरियो सागपात',
    imageUrl: 'https://images.unsplash.com/photo-1587486913049-53fc88980cfc?auto=format&fit=crop&q=80&w=600',
    status: 'In Season',
    statusNe: 'अहिले उपलब्ध छ',
    harvestCycle: 'Harvested: Every Morning',
    harvestCycleNe: 'संकलन: प्रत्येक बिहान',
    description: 'The Nepalese mountain favorite. Highly aromatic, mustard-spiced tender leaves that contain superior mineral content and natural antioxidants.',
    descriptionNe: 'नेपालीहरूको लोकप्रिय मौलिक स्वाद। उच्च खनिज तत्व र प्राकृतिक एन्टिअक्सिडेन्टले भरिपूर्ण, मनमोहक बासनादार र नरम पातहरू।',
    nutrients: ['Calcium', 'Iron', 'Vitamin C', 'Glucosinolates'],
    nutrientsNe: ['क्याल्सियम', 'फलाम', 'भिटामिन सी', 'ग्लुकोसिनोलेट्स'],
  },
  {
    id: 'p5',
    name: 'Snowball Cauliflower',
    nameNe: 'सेतो काउली',
    category: 'Seasonal Specialities',
    categoryNe: 'मौसमी विशेष',
    imageUrl: 'https://images.unsplash.com/photo-1568584711075-3d021a7c3ec3?auto=format&fit=crop&q=80&w=600',
    status: 'In Season',
    statusNe: 'अहिले उपलब्ध छ',
    harvestCycle: 'Harvested: Every Monday & Saturday',
    harvestCycleNe: 'संकलन: प्रत्येक सोमबार र शनिबार',
    description: 'Densely packed, ivory florets wrapped in protective thick waxy leaves. Sweet and buttery when roasted or prepared in high-end traditional curries.',
    descriptionNe: 'मोटो सुरक्षात्मक पातभित्र बाक्लो सेतो कली। तरकारी वा विशेष नेपाली परिकारहरू बनाउँदा असाध्यै स्वादिलो र मुलायम हुने।',
    nutrients: ['Choline', 'Sulforaphane', 'Vitamin B-6', 'Potassium'],
    nutrientsNe: ['कोलिन', 'सल्फोराफेन', 'भिटामिन बी-६', 'पोटासियम'],
  },
  {
    id: 'p6',
    name: 'Red Daikon Mula (Radish)',
    nameNe: 'रातो मूला',
    category: 'Root Crops',
    categoryNe: 'जरायुक्त तरकारी',
    imageUrl: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=600',
    status: 'In Season',
    statusNe: 'अहिले उपलब्ध छ',
    harvestCycle: 'Harvested: Every Thursday',
    harvestCycleNe: 'संकलन: प्रत्येक बिहीबार',
    description: 'An exceptional root with a crisp, spicy bite. Perfect for authentic farm-house fermentations (achar) and fresh salad garnishing.',
    descriptionNe: 'क्रिस्पी र थोरै पिरो स्वाद भएको उत्कृष्ट जरा। घरेलु अचार बनाउन र सलादको रूपमा काँचै खान उपयुक्त।',
    nutrients: ['Vitamin C', 'Diastase Enzyme', 'Zinc', 'Fiber'],
    nutrientsNe: ['भिटामिन सी', 'डायास्टेस इन्जाइम', 'जस्ता (जिंक)', 'फाइबर'],
  },
  {
    id: 'p7',
    name: 'Tender Baby Spinach',
    nameNe: 'बेबी पालुङ्गो साग',
    category: 'Leafy Greens',
    categoryNe: 'हरियो सागपात',
    imageUrl: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=600',
    status: 'Coming Next Month',
    statusNe: 'आगामी मौसममा',
    harvestCycle: 'Coming Season: July',
    harvestCycleNe: 'आगामी मौसम: असार/साउन',
    description: 'Meticulously micro-sprinkled baby leaf crop, tender stalks, rich iron profile, and velvety sweetness that melts instantly in sautés.',
    descriptionNe: 'सुक्ष्म सिंचाई प्रविधिबाट उमारिने कलिला नरम पातहरू, प्रशस्त मात्रामा आइरन र हल्का मीठो सुगन्ध।',
    nutrients: ['Iron', 'Calcium', 'Magnesium', 'Vitamin B9'],
    nutrientsNe: ['फलाम (आइरन)', 'क्याल्सियम', 'म्याग्नेसियम', 'भिटामिन बी९'],
  },
  {
    id: 'p8',
    name: 'Imperial Baby Broccoli',
    nameNe: 'विशेष बेबी ब्रोकाउली',
    category: 'Seasonal Specialities',
    categoryNe: 'मौसमी विशेष',
    imageUrl: 'https://images.unsplash.com/photo-1584270354949-c26b0d5b4a0c?auto=format&fit=crop&q=80&w=600',
    status: 'Coming Next Month',
    statusNe: 'आगामी मौसममा',
    harvestCycle: 'Coming Season: August',
    harvestCycleNe: 'आगामी मौसम: साउन/भदौ',
    description: 'Long tender, sweet-tasted edible stems leading to small tight-packed florets. Excellent for luxury restaurant styling and modern steamed side-dishes.',
    descriptionNe: 'कलिलो र गुलियो डाँठ भएका साना र थुप्रिएका फूलहरू। होटल तथा आधुनिक रेस्टुरेन्टका परिकारहरूका निम्ति उपयुक्त।',
    nutrients: ['Vitamin C', 'Vitamin K', 'Fiber', 'Selenium'],
    nutrientsNe: ['भिटामिन सी', 'भिटामिन के', 'फाइबर', 'सेलेनियम'],
  }
];

export const qualityStandards: FarmStandard[] = [
  {
    step: '01',
    title: 'Field Level Precision Sorting',
    titleNe: 'फार्ममै सूक्ष्म छनोट प्रणाली',
    description: 'Only vegetable units achieving perfect size, pigment saturation, and blemish-free skin make it past our greenhouse gateways.'
  , descriptionNe: 'नेचुरल साइज, उत्कृष्ट रङ्ग र दाग-रहित ताजा स्वस्थ तरकारीहरू मात्र फार्म छनोटबाट अगाडि बढाइन्छ।'
  },
  {
    step: '02',
    title: 'Hygienic Purified Triple-Washing',
    titleNe: 'स्वास्थ्यवर्द्धक र शुद्ध तीन-तह धुलाई',
    description: 'Our washrooms run a sanitizing micro-filtration wash utilizing cold ozonated water to completely neutralize any surface impurities while conserving crisp shelf-life.'
  , descriptionNe: 'ओजोनेटेड चिसो पानी र सुक्ष्म-फिल्टर प्रणाली प्रयोग गरी सुक्ष्म जीव वा सतहका अशुद्धता पूर्ण रूपमा हटाई ताजापन कायम राखिन्छ।'
  },
  {
    step: '03',
    title: 'Oxygen-Regulated Modern Containers',
    titleNe: 'अक्सिजन नियन्त्रित आधुनिक बक्सहरू',
    description: 'Harvests are lined with bio-degradable, moisture-balancing wicking films inside aerated crates to halt oxidation and lock freshness.'
  , descriptionNe: 'अक्सिडेशन प्रक्रिया रोक्न र सुख्खा हुन नदिन हावा आवतजावत हुने बाकसभित्र जैविक जैविक-विघटनशील चिस्यान सन्तुलन गर्ने झिल्ली राखिन्छ।'
  },
  {
    step: '04',
    title: 'Eco-Friendly Bio-Degradable Crates',
    titleNe: 'वातावरण-मैत्री जैविक बाकसहरू',
    description: 'We protect against any friction-bruising during delivery to Kathmandu vendors by deploying our signature organic pine-wood and recycled eco-crates.'
  , descriptionNe: 'ढुवानीको समयमा तरकारीहरू कोचिने वा थिचिने समस्याबाट बचाउन अग्र्यानिक सल्लोको काठ र रिसाइकल गरिएका वातावरण-मैत्री बाकसहरू प्रयोग गरिन्छ।'
  }
];
