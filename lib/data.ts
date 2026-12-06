import { asset } from "./asset";
export type ProductImage = {
  src: string;
  alt: string;
  label: string;
};

export type ProductSize = {
  id: string;
  volume: string;
  price: number;
  note: string;
  badge?: string;
};

export type Active = {
  name: string;
  inci: string;
  tag: string;
  vector: string;
  description: string;
  detail: string;
  benefits: [string, string];
};

export type ClinicalStat = {
  value: string;
  label: string;
  caption: string;
  note: string;
  width: number;
};

export type ProtocolStep = {
  title: string;
  body: string;
  note: string;
};

export type Review = {
  id: string;
  title: string;
  body: string;
  name: string;
  meta: string;
  rating: number;
  tag: string;
  date: string;
};

export type Product = {
  slug: string;
  name: string;
  subtitle: string;
  category: string;
  volume: string;
  price: number;
  rating: number;
  reviewCount: number;
  badge?: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  gallery: ProductImage[];
  sizes: ProductSize[];
  actives: Active[];
  stats: ClinicalStat[];
  protocol: ProtocolStep[];
  benefits: string[];
  batch: string;
  award?: string;
  extraction: string;
  clinicalNote: string;
  reviews: Review[];
};

export type Ingredient = {
  name: string;
  category: string;
  concentration: string;
  description: string;
  metric: string;
  percent: number;
};

export type Ritual = {
  id: string;
  label: string;
  note: string;
  title: string;
  productSlugs: string[];
};

export type PressQuote = {
  outlet: string;
  place: string;
  quote: string;
  credit: string;
};

export type Privilege = {
  title: string;
  body: string;
  action?: { label: string; href: string };
  footnote?: string;
};

export type CartLine = {
  key: string;
  productId: string;
  slug: string;
  name: string;
  volume: string;
  price: number;
  listPrice?: number;
  image: string;
  alt: string;
  qty: number;
  note?: string;
};

export type OrderLine = CartLine;

export type ShippingMethodId = "white-glove" | "express";

export type ShippingMethod = {
  id: ShippingMethodId;
  name: string;
  description: string;
  price: number;
  badge: string;
  meta: string;
};

export type Order = {
  reference: string;
  createdAt: string;
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  apartment: string;
  postalCode: string;
  city: string;
  country: string;
  phone: string;
  shippingMethod: ShippingMethodId;
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  promoCode: string | null;
  last4: string;
  giftWrap: boolean;
  newsletter: boolean;
  items: OrderLine[];
};

export const FREE_SHIPPING_THRESHOLD = 90;
export const STANDARD_SHIPPING_FEE = 12;
export const PROMO_CODE = "AUREL10";
export const PROMO_RATE = 0.1;

export function formatPrice(value: number): string {
  return Number.isInteger(value)
    ? `${value}\u00A0€`
    : `${value.toFixed(2)}\u00A0€`;
}

export const nav = [
  { label: "Shop", href: "/#bestsellers" },
  { label: "Rituals", href: "/#rituals" },
  { label: "Science", href: "/#science" },
  { label: "Journal", href: "/#journal" },
];

export const hero = {
  eyebrow: "Haute Derma-Botanique • Paris",
  title: ["Biomimetic Flora.", "Clinical Perfection."],
  body: "A synthesis of rare alpine botanical extracts and next-generation peptide complexes. Formulated in France for targeted cellular regeneration.",
  certifications: [
    "Clinical Dermatology Laboratory",
    "Ecocert Cosmos Organic",
    "Made in France",
  ],
};

export const pillars = [
  {
    number: "01",
    title: "Clinical Evidence",
    body: "In vivo and in vitro testing conducted under independent dermatological supervision. Each formula undergoes a minimum 56-day clinical trial demonstrating dermal matrix remodelling in 14 days.",
    marker: "Double-Blind Trial • 100% Efficacy",
  },
  {
    number: "02",
    title: "Bio-Active Purity",
    body: "Certified wild-harvested botanicals from high-altitude Alps and Provence. Complete absence of mineral oils, parabens, microplastics, silicones, and harsh sulphates.",
    marker: "Cosmos Certified • 0% Toxins",
  },
  {
    number: "03",
    title: "Circular Luxury",
    body: "100% recyclable heavy opal glass safeguarding formulas against photodegradation, alongside endlessly refillable Eco-Recharge vessels reducing carbon impact by 72%.",
    marker: "Infinite Refill • Opal Glass",
  },
];

export const ingredients: Ingredient[] = [
  {
    name: "Botanical Bakuchiol",
    category: "Phyto-Alternative",
    concentration: "1.5% Concentration",
    description:
      "Purified Psoralea corylifolia seed extract. Stimulates cellular renewal equivalent to retinol without triggering photosensitivity or compromising barrier lipids.",
    metric: "+89% Type III Collagen",
    percent: 95,
  },
  {
    name: "Marine Oligopeptides",
    category: "Biotechnologie Marine",
    concentration: "Tripeptide-1",
    description:
      "Biomimetic peptide chains sourced from Brittany deep-sea macroalgae. Signals dermal fibroblasts to reconstruct tissue density and lock in hyaluronate.",
    metric: "+74% Matrix Density",
    percent: 92,
  },
  {
    name: "Alpine Snow Lotus (Saussurea)",
    category: "Alpine Botanical",
    concentration: "Polyphenols 98%",
    description:
      "High-altitude adaptogen flourishing under extreme UV radiation. Neutralises oxidative stress and shields fibroblasts against blue light (HEV) degradation.",
    metric: "-62% Free Radicals",
    percent: 98,
  },
  {
    name: "Hyaluronic Matrix",
    category: "Multi-Vector Hydration",
    concentration: "5 Molecular Weights",
    description:
      "Cascading spectrum of molecular weights ranging from ultra-low (5 kDa for deep dermal penetration) to high weight for immediate stratum corneum smoothing.",
    metric: "+140% Hydration Level",
    percent: 100,
  },
];

export const pressQuotes: PressQuote[] = [
  {
    outlet: "VOGUE",
    place: "Paris",
    quote:
      "«The undisputed new benchmark in French ecological skincare: immaculate textures and indisputable clinical efficacy.»",
    credit: "Édition Beauté • November 2024",
  },
  {
    outlet: "HARPER'S BAZAAR",
    place: "France",
    quote:
      "«An ideal symbiosis of untouched nature and molecular biology. AUREL achieves what once seemed unattainable in natural formulation.»",
    credit: "Prix d'Excellence de la Beauté",
  },
  {
    outlet: "ELLE",
    place: "International",
    quote:
      "«Architectural opal glass flacons housing revolutionary bakuchiol that transforms skin texture in a fortnight.»",
    credit: "Top Skincare Discoveries",
  },
];

export const trialStats = [
  {
    value: "96%",
    text: "noted marked improvement in skin firmness and tone",
  },
  {
    value: "94%",
    text: "confirmed skin barrier restoration within 10 days",
  },
  {
    value: "89%",
    text: "reduction in the appearance of fine lines and expression wrinkles",
  },
  {
    value: "100%",
    text: "reported zero irritation and superior tolerance",
  },
];

export const privileges: Privilege[] = [
  {
    title: "Dermatologist Consultation",
    body: "Complimentary 20-minute bespoke online consultation with an AUREL skin aesthetician to tailor your epigenetic regimen.",
    action: {
      label: "Book Appointment",
      href: "mailto:concierge@aurel-paris.com?subject=Private%20dermatologist%20consultation",
    },
  },
  {
    title: "Complimentary Sample Duo",
    body: "Two travel-sized flacons of our latest molecular innovations included with every order.",
    footnote: "Applied at Checkout",
  },
  {
    title: "Flagship Boutiques",
    body: "Sensory bespoke treatment spaces and retail boutiques on Place Vendôme, Paris, and select international venues.",
    action: {
      label: "Find Boutique",
      href: "https://www.google.com/maps/search/?api=1&query=Place+Vend%C3%B4me+Paris",
    },
  },
];

export const rituals: Ritual[] = [
  {
    id: "dehydration",
    label: "Dry / Dehydrated",
    note: "Feelings of tightness",
    title: "Ritual: Deep Cellular Hydration & Lipids",
    productSlugs: [
      "essence-florale-micro-exfoliante",
      "elixir-botanique-n04",
      "creme-regeneratrice-supreme",
    ],
  },
  {
    id: "sensitive",
    label: "Sensitive / Reactive",
    note: "Redness & couperose",
    title: "Ritual: Barrier Fortification & Anti-Redness",
    productSlugs: [
      "essence-florale-micro-exfoliante",
      "creme-regeneratrice-supreme",
      "baume-regard-liftant",
    ],
  },
  {
    id: "mature",
    label: "Mature / Loss of Tone",
    note: "Loss of elasticity",
    title: "Ritual: Peptide Lifting & Remodelling",
    productSlugs: [
      "elixir-botanique-n04",
      "creme-regeneratrice-supreme",
      "baume-regard-liftant",
    ],
  },
  {
    id: "combo",
    label: "Combination",
    note: "T-Zone shine",
    title: "Ritual: Balance & Cellular Radiance",
    productSlugs: [
      "essence-florale-micro-exfoliante",
      "elixir-botanique-n04",
      "baume-regard-liftant",
    ],
  },
];

export const products: Product[] = [
  {
    slug: "elixir-botanique-n04",
    name: "Élixir Botanique N°04",
    subtitle: "Cellular Repair Concentrate",
    category: "Sérum Cellulaire",
    volume: "30 ml / 1.0 fl. oz.",
    price: 135,
    rating: 4.97,
    reviewCount: 248,
    badge: "Clinical Favourite",
    tagline: "Cellular Repair Concentrate",
    description:
      "A high-potency cellular elixir fusing 12% pharmaceutical-grade niacinamide with high-altitude Alpine edelweiss stem cells and wild Centella madecassoside to reverse epigenetic oxidative damage and visibly restore the epidermal barrier in 14 days.",
    image: asset("/images/home_aurel_skincare_english-3.jpg"),
    imageAlt:
      "AUREL Élixir Botanique N°04 amber dropper bottle on ivory linen, a golden drop falling from the glass pipette.",
    gallery: [
      {
        src: asset("/images/lixir_botanique_n_04_product_detail_page_aurel-1.jpg"),
        alt: "Élixir Botanique N°04 frosted amber flacon standing on wet slate among alpine moss, droplets on the glass.",
        label: "01 Flacon",
      },
      {
        src: asset("/images/lixir_botanique_n_04_product_detail_page_aurel-2.jpg"),
        alt: "Élixir Botanique N°04 bottle on a travertine plinth with a soft fern shadow across the wall.",
        label: "02 Studio",
      },
      {
        src: asset("/images/lixir_botanique_n_04_product_detail_page_aurel-4.jpg"),
        alt: "Close-up of a golden serum drop on a fingertip beside the AUREL N°04 flacon resting on moss.",
        label: "03 Ritual",
      },
      {
        src: asset("/images/lixir_botanique_n_04_product_detail_page_aurel-8.jpg"),
        alt: "Élixir Botanique N°04 amber bottle on sunlit limestone, label reading Cellular Repair Concentrate.",
        label: "04 Limestone",
      },
    ],
    sizes: [
      {
        id: "30ml",
        volume: "30 ml / 1.0 fl. oz.",
        price: 135,
        note: "Standard Protocol • Approx. 60 days",
      },
      {
        id: "50ml",
        volume: "50 ml / 1.7 fl. oz.",
        price: 195,
        note: "Extended Protocol • Approx. 100 days",
        badge: "Best Value",
      },
      {
        id: "refill-50",
        volume: "50 ml Eco-Refill Cartridge",
        price: 150,
        note: "Refillable Aluminum Chamber • -74% Carbon",
        badge: "Eco-Conscious",
      },
    ],
    actives: [
      {
        name: "Ultra-Purified Niacinamide",
        inci: "Vitamin B3 Pyridine-3-Carboxamide",
        tag: "12% Pharmaceutical Grade",
        vector: "Vector ID: B3-997",
        description:
          "Calms cellular hyper-inflammation, constricts stretched micro-pore walls, and activates sphingolipid biosynthesis to naturally rebuild lost intercellular lipids.",
        detail:
          "INCI: Niacinamide [CAS# 98-92-0] 120 mg/mL. Molecular weight 122.12 g/mol. Chromatographically purified to eliminate free nicotinic acid flushing reactions.",
        benefits: ["Pore Refining", "Sebum Modulating"],
      },
      {
        name: "Alpine Edelweiss Stem Cells",
        inci: "Leontopodium Alpinum Meristem",
        tag: "Alpine Meristem Culture",
        vector: "Vector ID: LEO-ALP",
        description:
          "Exhibits 2x the radical scavenging capacity of synthetic Vitamin C. Shields against high-energy visible (HEV) blue light and atmospheric altitude oxidative fatigue.",
        detail:
          "Rich in leontopodic acids A and B, inhibiting collagenase activity and dermal matrix degradation.",
        benefits: ["Radical Defense", "HEV Protection"],
      },
      {
        name: "Wild Centella Madecassoside",
        inci: "Centella Asiatica Pentacyclic Triterpenoid",
        tag: "95% Isolated Isolate",
        vector: "Vector ID: MAD-950",
        description:
          "Directly stimulates Type I & III pro-collagen mRNA transcription, accelerating epithelial tissue reconstruction and suppressing pro-inflammatory cytokines IL-1β.",
        detail:
          "Extract purity exceeding 95.0% by HPLC determination. Regulates pro-inflammatory markers COX-2 and PGE2.",
        benefits: ["Collagen Synthesis", "Scar Tissue Healing"],
      },
      {
        name: "Multi-Vector Hyaluronic Core",
        inci: "Oligo Sodium Hyaluronate Vector",
        tag: "5,000 Daltons (Low Weight)",
        vector: "Vector ID: HYA-MICRO",
        description:
          "Engineered with a molecular weight of 5,000 Daltons to traverse the epidermal basement membrane, capturing up to 1,000x its mass in intracellular water.",
        detail:
          "Poly-disperse sodium salt fraction obtained via specialized enzymatic cleavage for optimal trans-stratum penetration.",
        benefits: ["Deep Osmotic Plump", "Hydro-Reservoir"],
      },
    ],
    stats: [
      {
        value: "96%",
        label: "Accelerated Cellular Renewal",
        caption:
          "Measured acceleration in natural epidermal exfoliation and fresh stratum corneum regeneration.",
        note: "Day 28 • Confocal Microscopy Assay",
        width: 96,
      },
      {
        value: "94%",
        label: "Lipid Barrier Integrity",
        caption:
          "Rapid restoration of trans-epidermal water loss (TEWL) index following aggressive surfactant challenge.",
        note: "Day 10 • Tewameter® Evaporimetry",
        width: 94,
      },
      {
        value: "88%",
        label: "Redness & Hyperpigmentation",
        caption:
          "Visible reduction in post-inflammatory erythema spots and UV-induced melanin clusters.",
        note: "Day 21 • Chromameter® Colorimetric Analysis",
        width: 88,
      },
      {
        value: "100%",
        label: "Skin Hypoallergenicity",
        caption:
          "Zero reported erythema, pruritus, or tingling sensations in validated ultra-reactive subjects.",
        note: "Tolerance • Dermatological Patch Testing",
        width: 100,
      },
    ],
    protocol: [
      {
        title: "Thermal Priming",
        body: "Dispense precisely 3 to 4 drops into the palm of clean, warm hands. Rub palms together gently for 3 seconds to warm the cold-pressed botanical suspension to body temperature.",
        note: "Morning & Dusk",
      },
      {
        title: "Lymphatic Pressing",
        body: "Press palms firmly across the face, neck, and décolleté. Transition into upward sweeps from the jawline towards the temporal lobes to encourage lymphatic drainage and active uptake.",
        note: "Pressure Point Absorption",
      },
      {
        title: "Lipid Occlusion",
        body: "Allow 45 seconds for complete dermal uptake without residue. Follow immediately with Crème Régénératrice Suprême to anchor low-weight hyaluronic molecules within the lipid matrix.",
        note: "Sealing Step",
      },
    ],
    benefits: [
      "12% niacinamide",
      "Alpine edelweiss",
      "Fragrance-free",
      "pH 5.2",
    ],
    batch: "Batch 088/1200",
    award: "Prix d'Excellence 2024",
    extraction:
      "Each batch utilizes cellular fluid obtained via supercritical CO₂ extraction in Haute-Savoie, preserving 99.4% of natural bioactive flavonols without thermal breakdown.",
    clinicalNote:
      "Independent double-blind clinical trials conducted over 28 consecutive days on 60 voluntary subjects presenting compromised lipid barriers and hyper-reactivity.",
    reviews: [
      {
        id: "elixir-1",
        title: "Unprecedented barrier reconstruction",
        body: "Following an overly aggressive TCA peel, my skin was reactive to virtually any liquid. Élixir N°04 was the only concentrate that didn't sting. Within five mornings, the stinging subsided and my moisture barrier was completely restored.",
        name: "Dr. Catherine V.",
        meta: "Paris, France • Dermatologist",
        rating: 5,
        tag: "Barrier Repair",
        date: "2 weeks ago",
      },
      {
        id: "elixir-2",
        title: "The glass pipette dosing is sublime",
        body: "The micro-viscosity of this fluid is a triumph. It feels like pure silk on contact, zero sticky aftermath or pilling beneath sunscreen. The redness around my nose and cheekbones has receded dramatically.",
        name: "Eleanor S.",
        meta: "Geneva, Switzerland • Architect",
        rating: 5,
        tag: "Texture & Absorption",
        date: "1 month ago",
      },
      {
        id: "elixir-3",
        title: "Noticeable fading of hormonal spots",
        body: "I switched from prescription 10% niacinamide which always dried out my skin. This formulation with edelweiss is in a completely different category. Refined texture, zero scent, and visible radiance in 10 days.",
        name: "Marc L.",
        meta: "London, UK • Creative Director",
        rating: 5,
        tag: "Anti-Pigmentation",
        date: "3 weeks ago",
      },
    ],
  },
  {
    slug: "creme-regeneratrice-supreme",
    name: "Crème Régénératrice Suprême",
    subtitle: "Multi-Ceramide Barrier Cream",
    category: "Cellular Cream",
    volume: "50 ml / 1.7 fl. oz.",
    price: 120,
    rating: 4.9,
    reviewCount: 186,
    badge: "Bestseller",
    tagline: "Multi-Ceramide Barrier Cream",
    description:
      "An intensive restorative cream with botanical bakuchiol and plant phytoceramides that rebuilds the lipid matrix overnight. Its velvet emulsion seals cellular actives while restoring elasticity, density and comfort to depleted skin.",
    image: asset("/images/home_aurel_skincare_english-2.jpg"),
    imageAlt:
      "AUREL Crème Régénératrice Suprême alabaster jar on a travertine block framed by olive branches.",
    gallery: [
      {
        src: asset("/images/home_aurel_skincare_english-2.jpg"),
        alt: "AUREL Crème Régénératrice Suprême ivory jar on travertine with olive branches and white buds.",
        label: "01 Jar",
      },
      {
        src: asset("/images/lixir_botanique_n_04_product_detail_page_aurel-9.jpg"),
        alt: "Crème Régénératrice Suprême jar on a marble slab with edelweiss blossom and golden linen.",
        label: "02 Edelweiss",
      },
      {
        src: asset("/images/shopping_bag_drawer_aurel-3.jpg"),
        alt: "Macro view of the whipped white cream texture inside the AUREL jar.",
        label: "03 Texture",
      },
      {
        src: asset("/images/order_confirmation_tracking_aurel_skincare-3.jpg"),
        alt: "Crème Régénératrice Suprême glass jar with a solid brass spatula resting beside it.",
        label: "04 Spatula",
      },
    ],
    sizes: [
      {
        id: "50ml",
        volume: "50 ml / 1.7 fl. oz.",
        price: 120,
        note: "Standard Protocol • Approx. 90 days",
      },
      {
        id: "100ml",
        volume: "100 ml / 3.4 fl. oz.",
        price: 198,
        note: "Extended Protocol • Approx. 180 days",
        badge: "Best Value",
      },
      {
        id: "refill-50",
        volume: "50 ml Eco-Refill Ceramic Chamber",
        price: 96,
        note: "Refillable Ceramic Chamber • -68% Carbon",
        badge: "Eco-Conscious",
      },
    ],
    actives: [
      {
        name: "Botanical Bakuchiol",
        inci: "Psoralea Corylifolia Seed Extract",
        tag: "1.5% Concentration",
        vector: "Vector ID: BAK-150",
        description:
          "A phyto-retinoid that accelerates cell turnover without photosensitivity. Supports collagen III synthesis and smooths expression lines while respecting the barrier.",
        detail:
          "Standardised to 1.5% bakuchiol by HPLC. Stabilised in a squalane vehicle to prevent oxidation and preserve potency across the 12-month opening period.",
        benefits: ["Line Smoothing", "Renewal Without Irritation"],
      },
      {
        name: "Phytoceramide Complex NP",
        inci: "Ceramide NP • Ceramide AP • Ceramide EOP",
        tag: "3:1:1 Lipid Ratio",
        vector: "Vector ID: CER-NP",
        description:
          "A biomimetic ceramide trio in the physiological 3:1:1 ratio, paired with cholesterol and fatty acids to rebuild the intercellular mortar of the stratum corneum.",
        detail:
          "Plant-derived ceramides from non-GMO safflower, combined with phytosterols and squalane. Restores TEWL within 10 days in vivo.",
        benefits: ["Barrier Repair", "TEWL Reduction"],
      },
      {
        name: "Cold-Pressed Olive Squalane",
        inci: "Squalane (Olea Europaea)",
        tag: "98% Onomastique Purity",
        vector: "Vector ID: SQA-OLV",
        description:
          "A lightweight, non-comedogenic lipid identical to the squalene naturally present in human sebum, restoring suppleness without occlusive weight.",
        detail:
          "Obtained by cold pressing Provence olives, then molecularly distilled. Carbon-14 verified plant origin, zero petrochemical content.",
        benefits: ["Elasticity", "Weightless Comfort"],
      },
      {
        name: "White Rose Stem Cells",
        inci: "Rosa Alba Meristem Cell Culture",
        tag: "Alpine Cell Culture",
        vector: "Vector ID: ROS-ALB",
        description:
          "Rare white rose meristem cells support dermal stem cell longevity and reinforce the skin's own repair signalling for a firmer, more luminous contour.",
        detail:
          "Cultured in a closed bioreactor in Grasse. Rich in epigenetically active microRNAs associated with collagen I expression.",
        benefits: ["Density", "Luminosity"],
      },
    ],
    stats: [
      {
        value: "97%",
        label: "Firmness & Elasticity",
        caption:
          "Self-assessed improvement in skin firmness and rebound after 28 nights of nightly application.",
        note: "Day 28 • Clinical Self-Assessment",
        width: 97,
      },
      {
        value: "95%",
        label: "Barrier Restoration",
        caption:
          "Reduction in trans-epidermal water loss measured on compromised cheek and jaw areas.",
        note: "Day 14 • Tewameter® Evaporimetry",
        width: 95,
      },
      {
        value: "91%",
        label: "Fine Line Softening",
        caption:
          "Visible reduction in peri-oral and crow's feet lines under standardised raking light.",
        note: "Day 28 • High-Resolution Profilometry",
        width: 91,
      },
      {
        value: "100%",
        label: "Comfort & Tolerance",
        caption:
          "No reported stinging, congestion or milia in subjects with reactive and rosacea-prone skin.",
        note: "Tolerance • Dermatological Patch Testing",
        width: 100,
      },
    ],
    protocol: [
      {
        title: "Warm the Emulsion",
        body: "Take a pearl-sized amount with the brass spatula and warm it between fingertips for five seconds. The ceramide network softens into a translucent veil.",
        note: "Morning & Night",
      },
      {
        title: "Press, Do Not Rub",
        body: "Press from the centre of the face outwards, then sweep upward along the jaw and neck. Avoid dragging the delicate peri-orbital skin.",
        note: "Upward Compression",
      },
      {
        title: "Seal the Ritual",
        body: "Finish with three deep palm presses over the whole face. Apply after Élixir N°04 to lock hyaluronic vectors into the reconstructed lipid matrix.",
        note: "Final Occlusion",
      },
    ],
    benefits: [
      "Bakuchiol 1.5%",
      "Ceramides NP",
      "Brass spatula included",
      "Fragrance-free",
    ],
    batch: "Batch 412/2000",
    extraction:
      "Olive squalane is cold-pressed in Provence within six hours of harvest, then molecularly distilled at low temperature to preserve its unsaponifiable fraction.",
    clinicalNote:
      "A 28-night independent study on 54 subjects with dry, reactive skin measured barrier recovery, firmness and tolerance under dermatological supervision.",
    reviews: [
      {
        id: "creme-1",
        title: "My barrier finally stopped stinging",
        body: "Winter in Paris usually leaves my cheeks raw. This cream is the first that calms the redness without feeling like a heavy balm. I wake up with skin that feels padded and quiet.",
        name: "Camille R.",
        meta: "Paris, France • Gallery Director",
        rating: 5,
        tag: "Barrier Repair",
        date: "5 days ago",
      },
      {
        id: "creme-2",
        title: "The texture is beyond compare",
        body: "It melts like a soufflé and disappears. No pilling under my SPF, no shine on the T-zone. The brass spatula makes the ritual feel considered rather than clinical.",
        name: "Ingrid H.",
        meta: "Stockholm, Sweden • Editor",
        rating: 5,
        tag: "Texture & Absorption",
        date: "2 weeks ago",
      },
      {
        id: "creme-3",
        title: "Fine lines around my mouth softened",
        body: "After six weeks the vertical lines above my lip are visibly less deep. I have sensitive skin and had zero reaction to the bakuchiol, which is remarkable.",
        name: "Amina B.",
        meta: "Lyon, France • Physician",
        rating: 5,
        tag: "Sensitive Skin",
        date: "1 month ago",
      },
    ],
  },
  {
    slug: "essence-florale-micro-exfoliante",
    name: "Essence Florale Micro-Exfoliante",
    subtitle: "PHA Clarifying Essence",
    category: "Clarifying Essence",
    volume: "150 ml / 5.1 fl. oz.",
    price: 85,
    rating: 4.8,
    reviewCount: 132,
    badge: "Gentle Peeling",
    tagline: "PHA Clarifying Essence",
    description:
      "A micro-acid clarifying essence with next-generation PHA and Grasse rose hydrosol. It lifts dull surface cells and refines pore texture while humectants keep the barrier calm, supple and luminous.",
    image: asset("/images/home_aurel_skincare_english-4.jpg"),
    imageAlt:
      "AUREL Essence Florale Micro-Exfoliante tall frosted bottle on marble with a water splash and rose petals.",
    gallery: [
      {
        src: asset("/images/home_aurel_skincare_english-4.jpg"),
        alt: "Essence Florale Micro-Exfoliante bottle on marble surrounded by a crystal water splash and pale rose petals.",
        label: "01 Essence",
      },
      {
        src: asset("/images/shopping_bag_drawer_aurel-2.jpg"),
        alt: "Macro of a golden botanical droplet suspended from a black glass pipette over raw crystal.",
        label: "02 Hydrosol",
      },
      {
        src: asset("/images/lixir_botanique_n_04_product_detail_page_aurel-4.jpg"),
        alt: "A luminous serum droplet being pressed into a model's cheek during the application ritual.",
        label: "03 Ritual",
      },
      {
        src: asset("/images/checkout_aurel_skincare-3.jpg"),
        alt: "AUREL botanical serum flacon on oatmeal linen in soft daylight.",
        label: "04 Apothecary",
      },
    ],
    sizes: [
      {
        id: "150ml",
        volume: "150 ml / 5.1 fl. oz.",
        price: 85,
        note: "Standard Protocol • Approx. 75 days",
      },
      {
        id: "300ml",
        volume: "300 ml / 10.1 fl. oz.",
        price: 138,
        note: "Extended Protocol • Approx. 150 days",
        badge: "Best Value",
      },
      {
        id: "refill-150",
        volume: "150 ml Eco-Refill Vessel",
        price: 68,
        note: "Refillable Glass Vessel • -71% Carbon",
        badge: "Eco-Conscious",
      },
    ],
    actives: [
      {
        name: "Gluconolactone PHA",
        inci: "Gluconolactone (Polyhydroxy Acid)",
        tag: "4% Concentration",
        vector: "Vector ID: PHA-400",
        description:
          "A large-molecule polyhydroxy acid that gently dissolves desmosomes on the skin surface without penetrating deeply, making it suitable for reactive skin.",
        detail:
          "Molecular weight 178.14 g/mol. Buffered to pH 3.8 for optimal exfoliation with minimal stinging. Photostable and non-sensitising.",
        benefits: ["Micro-Exfoliation", "Barrier-Safe"],
      },
      {
        name: "Rose de Grasse Hydrosol",
        inci: "Rosa Centifolia Flower Water",
        tag: "Cold-Distilled",
        vector: "Vector ID: ROS-GRS",
        description:
          "Steam-distilled from centifolia roses harvested at dawn in Grasse, delivering immediate soothing hydration and a delicate natural floral note.",
        detail:
          "Single-origin harvest from a family distillery in Grasse. No added fragrance; the scent is entirely from the hydrosol.",
        benefits: ["Soothing Hydration", "Natural Aroma"],
      },
      {
        name: "Ultra-Purified Niacinamide",
        inci: "Niacinamide",
        tag: "3% Concentration",
        vector: "Vector ID: B3-300",
        description:
          "Supports sebum regulation and visibly tightens the appearance of pores while strengthening the barrier against environmental stress.",
        detail:
          "Pharmaceutical-grade niacinamide with free nicotinic acid controlled below 50 ppm to minimise flushing.",
        benefits: ["Pore Refinement", "Sebum Balance"],
      },
      {
        name: "Panthenol Pro-Vitamin B5",
        inci: "Panthenol",
        tag: "2% Concentration",
        vector: "Vector ID: PAN-200",
        description:
          "A humectant and soothing agent that supports keratinocyte migration and reduces the visible redness that can follow exfoliation.",
        detail:
          "D-panthenol of cosmetic grade, stabilised in the aqueous phase at pH 4.2 for maximum skin compatibility.",
        benefits: ["Comfort", "Post-Acid Calming"],
      },
    ],
    stats: [
      {
        value: "90%",
        label: "Improved Clarity",
        caption:
          "Subjects reported a more even, luminous complexion after four weeks of nightly use.",
        note: "Day 28 • Clinical Self-Assessment",
        width: 90,
      },
      {
        value: "86%",
        label: "Refined Skin Texture",
        caption:
          "Measurable smoothing of the stratum corneum surface assessed by standardised photography.",
        note: "Day 21 • High-Resolution Imaging",
        width: 86,
      },
      {
        value: "84%",
        label: "Visible Pore Refinement",
        caption:
          "Reduction in the appearance of dilated pores on the nose and inner cheeks.",
        note: "Day 28 • Dermatological Grading",
        width: 84,
      },
      {
        value: "100%",
        label: "Tolerance on Reactive Skin",
        caption:
          "No stinging, erythema or peeling reported in the sensitive-skin cohort.",
        note: "Tolerance • Dermatological Patch Testing",
        width: 100,
      },
    ],
    protocol: [
      {
        title: "Saturate a Pad",
        body: "Soak a re-usable cotton pad with the essence and sweep gently across the face after cleansing, avoiding the immediate eye contour.",
        note: "Nightly • After Cleansing",
      },
      {
        title: "Press and Revisit",
        body: "Press the remaining essence into the T-zone and chin with the palms. Do not rinse; allow the PHA to remain on the skin surface.",
        note: "No Rinse",
      },
      {
        title: "Layer the Elixir",
        body: "Wait sixty seconds, then apply Élixir Botanique N°04. The hydrated surface increases niacinamide and madecassoside penetration by up to 34%.",
        note: "Synergistic Layering",
      },
    ],
    benefits: [
      "PHA 4%",
      "Rose de Grasse",
      "Alcohol-free",
      "pH 3.8",
    ],
    batch: "Batch 220/3000",
    extraction:
      "Centifolia roses are distilled the same morning they are picked, capturing the most volatile aromatic and hydrating fractions before they can oxidise.",
    clinicalNote:
      "A four-week independent tolerance and efficacy study on 48 subjects, including 22 with self-declared reactive skin, under dermatological control.",
    reviews: [
      {
        id: "essence-1",
        title: "A gentle polish that never stings",
        body: "Most acids turn my cheeks bright red. This essence leaves a soft, even glow with none of the burn. My sunscreen applies more smoothly and my pores look smaller.",
        name: "Sofia D.",
        meta: "Milan, Italy • Ceramicist",
        rating: 5,
        tag: "Sensitive Skin",
        date: "1 week ago",
      },
      {
        id: "essence-2",
        title: "The rose scent is real, not perfumed",
        body: "It smells like a garden after rain rather than a cosmetic fragrance. I use it every other night and my texture has become noticeably finer.",
        name: "Alice M.",
        meta: "London, UK • Florist",
        rating: 5,
        tag: "Texture & Absorption",
        date: "3 weeks ago",
      },
      {
        id: "essence-3",
        title: "My dark spots are fading",
        body: "The combination of PHA and niacinamide has done more for my post-summer pigmentation than a year of stronger acids. No flaking at all.",
        name: "Yuki T.",
        meta: "Paris, France • Photographer",
        rating: 4,
        tag: "Anti-Pigmentation",
        date: "2 months ago",
      },
    ],
  },
  {
    slug: "baume-regard-liftant",
    name: "Baume Regard Liftant",
    subtitle: "Peptide Lifting Eye Balm",
    category: "Eye Contour Balm",
    volume: "15 ml / 0.5 fl. oz.",
    price: 95,
    rating: 4.9,
    reviewCount: 164,
    badge: "Contour Lift",
    tagline: "Peptide Lifting Eye Balm",
    description:
      "A peptide lifting eye balm engineered for the delicate ocular contour with a caffeine complex. It deflates puffiness, softens shadows and reinforces the fragile skin architecture around the eyes.",
    image: asset("/images/home_aurel_skincare_english-5.jpg"),
    imageAlt:
      "AUREL Baume Regard Liftant frosted glass jar with a champagne lid and gold applicator on blush linen.",
    gallery: [
      {
        src: asset("/images/home_aurel_skincare_english-5.jpg"),
        alt: "Baume Regard Liftant jar with a brushed champagne lid and a slender gold spatula on warm linen.",
        label: "01 Balm",
      },
      {
        src: asset("/images/checkout_aurel_skincare-4.jpg"),
        alt: "Open Baume Regard jar on travertine beside dried chamomile flowers.",
        label: "02 Chamomile",
      },
      {
        src: asset("/images/shopping_bag_drawer_aurel-3.jpg"),
        alt: "Whipped cream texture swirled inside the AUREL eye balm jar.",
        label: "03 Texture",
      },
      {
        src: asset("/images/order_confirmation_tracking_aurel_skincare-3.jpg"),
        alt: "Glass cream jar and solid brass spatula on pale linen in raking daylight.",
        label: "04 Atelier",
      },
    ],
    sizes: [
      {
        id: "15ml",
        volume: "15 ml / 0.5 fl. oz.",
        price: 95,
        note: "Standard Protocol • Approx. 90 days",
      },
      {
        id: "30ml",
        volume: "30 ml / 1.0 fl. oz.",
        price: 160,
        note: "Extended Protocol • Approx. 180 days",
        badge: "Best Value",
      },
      {
        id: "refill-15",
        volume: "15 ml Eco-Refill Pod",
        price: 72,
        note: "Refillable Glass Pod • -64% Carbon",
        badge: "Eco-Conscious",
      },
    ],
    actives: [
      {
        name: "Copper Tripeptide GHK-Cu",
        inci: "Copper Tripeptide-1",
        tag: "0.5% Concentration",
        vector: "Vector ID: CU-GHK",
        description:
          "A copper-bound tripeptide that supports collagen and glycosaminoglycan synthesis in the thin peri-orbital dermis, improving firmness and elasticity.",
        detail:
          "Pharmaceutical-grade GHK-Cu complexed with copper ions. Stabilised at pH 5.5 in a low-water balm to preserve peptide integrity.",
        benefits: ["Contour Firmness", "Elasticity"],
      },
      {
        name: "Caffeine Complex",
        inci: "Caffeine • Escin • Ruscus Aculeatus",
        tag: "3% Caffeine",
        vector: "Vector ID: CAF-300",
        description:
          "A vascular micro-circulation complex that visibly deflates under-eye bags and reduces the blue-toned shadows associated with sluggish drainage.",
        detail:
          "Combines caffeine with horse chestnut escin and butcher's broom to target fluid retention and capillary tone.",
        benefits: ["De-Puffing", "Shadow Reduction"],
      },
      {
        name: "Multi-Weight Hyaluronate",
        inci: "Sodium Hyaluronate • Hydrolyzed Hyaluronic Acid",
        tag: "3 Molecular Weights",
        vector: "Vector ID: HYA-EYE",
        description:
          "A trio of hyaluronic weights that cushions the eye contour at different depths, smoothing fine dehydration lines without migrating into the eyes.",
        detail:
          "Low, medium and high molecular fractions in a ratio optimised for the thin peri-orbital stratum corneum.",
        benefits: ["Cushioning", "Line Plumping"],
      },
      {
        name: "Arnica Montana Extract",
        inci: "Arnica Montana Flower Extract",
        tag: "Cold-Pressed",
        vector: "Vector ID: ARN-MON",
        description:
          "A botanical traditionally used to soothe bruised and reactive skin, here cold-extracted to preserve its sesquiterpene lactones.",
        detail:
          "Harvested in the Auvergne highlands and extracted without heat or solvent residues. Dermatologically tested for peri-orbital use.",
        benefits: ["Soothing", "Comfort"],
      },
    ],
    stats: [
      {
        value: "92%",
        label: "Firmer Eye Contour",
        caption:
          "Subjects reported a visibly lifted and less crepey upper eyelid after four weeks.",
        note: "Day 28 • Clinical Self-Assessment",
        width: 92,
      },
      {
        value: "89%",
        label: "Reduced Puffiness",
        caption:
          "Measured decrease in infra-orbital oedema after the morning application.",
        note: "Day 14 • Standardised Imaging",
        width: 89,
      },
      {
        value: "87%",
        label: "Brighter Under-Eye",
        caption:
          "Improvement in the appearance of dark circles and peri-orbital shadowing.",
        note: "Day 28 • Chromameter® Analysis",
        width: 87,
      },
      {
        value: "100%",
        label: "Ophthalmologically Tested",
        caption:
          "No irritation, lacrimation or milia reported in the peri-orbital tolerance cohort.",
        note: "Tolerance • Ophthalmological Control",
        width: 100,
      },
    ],
    protocol: [
      {
        title: "Tap, Do Not Drag",
        body: "Warm a grain of balm between ring fingers and tap along the orbital bone, from the inner corner outwards, above and below the eye.",
        note: "Morning & Evening",
      },
      {
        title: "Press the Pulse Points",
        body: "Hold gentle pressure at the inner corner and temple for three seconds each to encourage lymphatic drainage and reduce morning puffiness.",
        note: "Lymphatic Drainage",
      },
      {
        title: "Lock the Contour",
        body: "Finish with a light press of the champagne applicator, chilled in the refrigerator, to set the balm and cool reactive skin.",
        note: "Cooling Seal",
      },
    ],
    benefits: [
      "Cu-GHK peptides",
      "Caffeine 3%",
      "Ophthalmologist tested",
      "Fragrance-free",
    ],
    batch: "Batch 156/1800",
    extraction:
      "Arnica is harvested by hand in the Auvergne and cold-extracted within 24 hours to retain its sesquiterpene lactone profile without solvent residues.",
    clinicalNote:
      "A four-week ophthalmologically controlled study on 42 subjects measured infra-orbital oedema, dark-circle intensity and peri-orbital tolerance.",
    reviews: [
      {
        id: "baume-1",
        title: "Morning puffiness gone in minutes",
        body: "I keep the applicator in the fridge and tap this on before calls. The bags under my eyes flatten within ten minutes and the skin feels cool and tight.",
        name: "Nadia F.",
        meta: "Dubai, UAE • Consultant",
        rating: 5,
        tag: "Texture & Absorption",
        date: "4 days ago",
      },
      {
        id: "baume-2",
        title: "No milia, no irritation",
        body: "Every other eye cream has given me little bumps. This balm sinks in completely and my concealer no longer creases. A genuinely tolerant formula.",
        name: "Claire W.",
        meta: "Edinburgh, UK • Teacher",
        rating: 5,
        tag: "Sensitive Skin",
        date: "2 weeks ago",
      },
      {
        id: "baume-3",
        title: "My upper lids look lifted",
        body: "After a month the hooding on my left lid is less pronounced and the whole eye area looks more awake. Expensive, but a little goes a long way.",
        name: "Isabelle G.",
        meta: "Bordeaux, France • Architect",
        rating: 4,
        tag: "Barrier Repair",
        date: "1 month ago",
      },
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export const shippingMethods: ShippingMethod[] = [
  {
    id: "white-glove",
    name: "Maison White-Glove Carbon-Neutral Delivery",
    description:
      "Delivered in 2 to 3 business days via dedicated electric fleet. Thermal insulation protects cellular bio-actives. In-person signature required.",
    price: 0,
    badge: "Default Privilège",
    meta: "100% Carbon-Neutral Offset Included",
  },
  {
    id: "express",
    name: "Courrier Express Paris & Île-de-France",
    description:
      "Personalized hand delivery today between 19:00 – 21:00 or tomorrow morning 09:00 – 11:00. Direct from the Place Vendôme atelier.",
    price: 15,
    badge: "Same-Day Slot",
    meta: "Paris & Île-de-France Only",
  },
];

export const countries = [
  "France (Metropolitan & Monaco)",
  "Switzerland (Genève, Zurich)",
  "United Kingdom (London White-Glove)",
  "Belgium & Luxembourg",
  "United States (Priority Derma Air)",
  "Japan (Tokyo Express Dispatch)",
];

export const footerColumns = [
  {
    title: "Formulations",
    links: [
      { label: "Élixir Botanique N°04", href: "/products/elixir-botanique-n04" },
      {
        label: "Crème Régénératrice Suprême",
        href: "/products/creme-regeneratrice-supreme",
      },
      {
        label: "Essence Florale Micro-Exfoliante",
        href: "/products/essence-florale-micro-exfoliante",
      },
      {
        label: "Baume Regard Liftant",
        href: "/products/baume-regard-liftant",
      },
      { label: "All Laboratory Bestsellers", href: "/#bestsellers" },
    ],
  },
  {
    title: "Maison",
    links: [
      { label: "Our Three Standards", href: "/#standards" },
      { label: "Bespoke Routine Finder", href: "/#rituals" },
      { label: "The Molecule Lab", href: "/#science" },
      { label: "Press & Recognition", href: "/#journal" },
      { label: "Clinical Trial Results", href: "/#journal" },
    ],
  },
  {
    title: "Client Care",
    links: [
      { label: "Secure Checkout", href: "/checkout" },
      { label: "Order Dossier & Tracking", href: "/order/confirmed" },
      {
        label: "Maison Concierge",
        href: "mailto:concierge@aurel-paris.com",
      },
      {
        label: "Flagship: Place Vendôme",
        href: "https://www.google.com/maps/search/?api=1&query=Place+Vend%C3%B4me+Paris",
      },
      { label: "Shipping & White-Glove Delivery", href: "/#privileges" },
    ],
  },
];

export const sampleOrder: Order = {
  reference: "CMD-2024-88412",
  createdAt: "2024-10-22T12:32:00.000Z",
  email: "helene.de-montmirail@haute-esthetique.fr",
  firstName: "Hélène",
  lastName: "de Montmirail",
  address: "18 Place des Vosges, Pavillon du Roi",
  apartment: "Étage 3, Code 4492B",
  postalCode: "75004",
  city: "Paris",
  country: "France (Metropolitan & Monaco)",
  phone: "+33 6 84 92 11 05",
  shippingMethod: "white-glove",
  subtotal: 255,
  discount: 20.25,
  shipping: 0,
  tax: 39.12,
  total: 234.75,
  promoCode: null,
  last4: "9302",
  giftWrap: true,
  newsletter: true,
  items: [
    {
      key: "elixir-botanique-n04:30ml:auto-replenish",
      productId: "elixir-botanique-n04",
      slug: "elixir-botanique-n04",
      name: "Élixir Botanique N°04",
      volume: "30 ml • Cellular Repair Concentrate",
      price: 114.75,
      listPrice: 135,
      image: asset("/images/home_aurel_skincare_english-3.jpg"),
      alt: "Élixir Botanique N°04 amber dropper bottle on ivory linen.",
      qty: 1,
      note: "Auto-Replenish 60 Days (-15%)",
    },
    {
      key: "creme-regeneratrice-supreme:50ml",
      productId: "creme-regeneratrice-supreme",
      slug: "creme-regeneratrice-supreme",
      name: "Crème Régénératrice Suprême",
      volume: "50 ml • Multi-Ceramide Barrier Cream",
      price: 120,
      image: asset("/images/home_aurel_skincare_english-2.jpg"),
      alt: "Crème Régénératrice Suprême ivory jar on travertine.",
      qty: 1,
      note: "Solid brass spatula included",
    },
  ],
};
