export interface FragranceNote {
  category: "Top" | "Heart" | "Base";
  notes: string[];
}

export interface ProductVariant {
  size: "50ml" | "100ml";
  price: number;
  inStock: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: "Floral" | "Woody" | "Fresh" | "Amber" | "Oriental";
  rating: number;
  reviewsCount: number;
  description: string;
  shortDescription: string;
  variants: ProductVariant[];
  defaultPrice: number;
  primaryNotes: string[];
  notesPyramid: {
    top: string[];
    heart: string[];
    base: string[];
  };
  image: string;
  gallery: string[];
  perfumerQuote?: {
    text: string;
    author: string;
  };
  sourcing: {
    location: string;
    description: string;
  };
  vesselDetails: string;
  ingredients: string;
  featured?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: "velvet-rose",
    slug: "velvet-rose",
    name: "Gulab-E-Khaas (Velvet Rose)",
    subtitle: "Eau de Parfum Concentrate",
    category: "Floral",
    rating: 4.9,
    reviewsCount: 184,
    shortDescription: "Pure Kannauj Damask Rose distilled in traditional copper degs with golden amber and pink peppercorns.",
    description: "Gulab-E-Khaas is an ode to royal Mughal gardens. Hand-plucked before sunrise in the historic flower fields of Kannauj (the perfume capital of India), pure Damask Rose petals are hydro-distilled using centuries-old artisanal copper degs. Blended with Kashmir saffron, warm amber, and crushed pink peppercorn, it creates a royal, lingering sillage.",
    variants: [
      { size: "50ml", price: 2499, inStock: true },
      { size: "100ml", price: 3899, inStock: true },
    ],
    defaultPrice: 2499,
    primaryNotes: ["Kannauj Gulab", "Kashmir Saffron", "Golden Amber"],
    notesPyramid: {
      top: ["Kannauj Rose Petals", "Pink Peppercorn", "Kashmiri Kahwa Notes"],
      heart: ["Pure Damask Rose Absolute", "Madurai Jasmine", "Cardamom"],
      base: ["Warm Golden Amber", "Mysore Sandalwood", "Pure White Musk"],
    },
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAnjZyx8nybpq8M17uy_n7Kztv9KHKybdpRlPsdTpgDWPuw1tcLKfThw2rxGZNkJVoyZrxT94sdHRLdp2xfSanY0snqaQovngkyqpO_u3DHpyvNwvD7ZxEtA2wbZ9Pvg1NhRWFTQUSsQlNvew3sPYGsX-hpe_9bI5kcktZwEx-ngRTCH_OWHdv0jK5FXRF12y1JAA8SQkl1pdqU2QaaORhOX-iRhyTImslbevWV7cQPAEUIwv6xpAbrfg",
    gallery: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAnjZyx8nybpq8M17uy_n7Kztv9KHKybdpRlPsdTpgDWPuw1tcLKfThw2rxGZNkJVoyZrxT94sdHRLdp2xfSanY0snqaQovngkyqpO_u3DHpyvNwvD7ZxEtA2wbZ9Pvg1NhRWFTQUSsQlNvew3sPYGsX-hpe_9bI5kcktZwEx-ngRTCH_OWHdv0jK5FXRF12y1JAA8SQkl1pdqU2QaaORhOX-iRhyTImslbevWV7cQPAEUIwv6xpAbrfg",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDEh0Ld1nRjgUWcNrD1_dZxmdowhPQtF_8VY4yPmyCZXCa4V4IWe2mipRisJzfX6tsdjAjLWVxk7b03z_LcPqLicMWuRfKvjuwv_pIiDsVs5kYfaegDf5oCo1KMiRN8bE2mYpfj4FQzwJl8aIHtVd6-QxnF1OMTq-Xo4bQ1ebuwXc5n1bnVE4U9N0Urkb8qzRH73nZee2-DIeUH77OsGfp2xgKlqNtBRQLxgWpH4pGTdG-CuvTB_QpDuw",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCJ0CJxCbSyNPz3xiX20AvPDmF1s-X7jFY1cXNQy6VpO6_BOcIECj7B88IF7mleCV6iwkEQDlziriXORFW6rxScDjnQSiJ_8nS2vAwxnkn_KEWCt19KbWByyYzq3CuNiS4LsZCvUWt2AmkQcW6zvX17dGSbED4J4DlfvFIs9s7cJLLCaacJKgREgX1BkDxmFKtGwNtvPecO_iTy-ctgxmWIh5rpIKG0x_9Puyh4xkEd0ZePDMayeFRjTQ"
    ],
    perfumerQuote: {
      text: "The morning dew on Kannauj roses possesses a purity that no synthetic compound in the world can replicate.",
      author: "Master Attar Perfumer, Pt. Sharma, Kannauj",
    },
    sourcing: {
      location: "Kannauj, Uttar Pradesh",
      description: "Organic Desi Damask roses harvested at 4 AM along the holy banks of the Ganges.",
    },
    vesselDetails: "Monolith architectural heavy glass flacon with brushed golden brass collar.",
    ingredients: "Organic Grain Alcohol, Pure Kannauj Rose Oil, Fragrance (Parfum), Aqua, Linalool, Citronellol, Geraniol.",
    featured: true,
  },
  {
    id: "oud-silence",
    slug: "oud-silence",
    name: "Assam Royale (Oud Silence)",
    subtitle: "Extrait de Parfum Intense",
    category: "Woody",
    rating: 5.0,
    reviewsCount: 142,
    shortDescription: "Aged wild Assamese Agarwood, sacred temple resins, earthy vetiver (Khus), and smoky cedar.",
    description: "Assam Royale captures the mystical depth of ancient northeastern rainforests. Sourced from aged, naturally infected Aquilaria trees in Upper Assam, this opulent oud is softened with aromatic Kannauj Khus (Vetiver), smoked leather, and wild nutmeg. An unforgettable signature of royal authority.",
    variants: [
      { size: "50ml", price: 3499, inStock: true },
      { size: "100ml", price: 5299, inStock: true },
    ],
    defaultPrice: 3499,
    primaryNotes: ["Assam Wild Oud", "Kannauj Khus (Vetiver)", "Smoked Leather"],
    notesPyramid: {
      top: ["Smoked Frankincense", "Green Cardamom", "Tellicherry Black Pepper"],
      heart: ["Wild Assam Oud Wood", "Himalayan Cedar", "Nutmeg"],
      base: ["Indian Khus Root", "Dark Amber Resin", "Leather"],
    },
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBX3LZkr0-kAjfTUpMagU4bUJXAXUPcUiHHcyp29L6zW__paT7688mc1b-lQb_IuctB3SrN5S-oE0WkqoqAuzeUw7-G9UegvgE62iqUtM1ySd6-9rBmmztCcc_v6VkDA9g3OTS4eBgL_8awIzyg6j6OZqL46KXO7cV68Nln-rUtm2lKNSboS-PDjiP3aBIwPpQ9ZdIWnQuupdz_zh86VBJHlMml72bc2rC3jtRy5DcZ8oZ9nAanvX7fsg",
    gallery: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBX3LZkr0-kAjfTUpMagU4bUJXAXUPcUiHHcyp29L6zW__paT7688mc1b-lQb_IuctB3SrN5S-oE0WkqoqAuzeUw7-G9UegvgE62iqUtM1ySd6-9rBmmztCcc_v6VkDA9g3OTS4eBgL_8awIzyg6j6OZqL46KXO7cV68Nln-rUtm2lKNSboS-PDjiP3aBIwPpQ9ZdIWnQuupdz_zh86VBJHlMml72bc2rC3jtRy5DcZ8oZ9nAanvX7fsg"
    ],
    perfumerQuote: {
      text: "True Assam Oud is meditative and sacred. It slows down time and grounds the soul.",
      author: "Master Distiller, B. Borah, Hojai Assam",
    },
    sourcing: {
      location: "Hojai & Golaghat, Assam",
      description: "Ethically harvested wild Agarwood aged for 12 years before hydro-distillation.",
    },
    vesselDetails: "Smoked obsidian crystal flacon with solid gold metallic cap.",
    ingredients: "Organic Grain Alcohol, Assam Agarwood Oil, Natural Vetiver Extract, Parfum, Coumarin, Eugenol.",
    featured: true,
  },
  {
    id: "lumiere",
    slug: "lumiere",
    name: "Noor-E-Subah (Lumière)",
    subtitle: "Eau de Parfum",
    category: "Fresh",
    rating: 4.8,
    reviewsCount: 129,
    shortDescription: "Sparkling Nilgiri White Tea, Himalayan citrus, crisp morning dew, and solar amber.",
    description: "Noor-E-Subah (Light of the Dawn) evokes the crisp breeze blowing over the tea hills of Nilgiri and the citrus groves of Himachal. Bright, sparkling, uplifting, and wrapped in clean white musk and sunlit blonde woods.",
    variants: [
      { size: "50ml", price: 2299, inStock: true },
      { size: "100ml", price: 3499, inStock: true },
    ],
    defaultPrice: 2299,
    primaryNotes: ["Nilgiri White Tea", "Himalayan Citrus", "Solar Musk"],
    notesPyramid: {
      top: ["Himalayan Bergamot", "Green Mandarin", "Morning Dewdrops"],
      heart: ["Nilgiri White Tea Buds", "Orange Blossom", "Lotus Flower"],
      base: ["Clean Crystal Musk", "Blonde Cedar", "Solar Amber"],
    },
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC_L7Hgz-cvgXPZ-89tzv1Q6-OwkjJY3orrJAH2Ci37LMsQAT1ilLUpoOJwwekWUON3L8fv69YW8VRgmTVuh3EFmqXcLTe6IMPubbTfvecxFZvz7DADTmq5Sw35a8CKTQ95LrjL9W7igbVocs_c4qEou5SeNp8XyzFmD-U257F55tl6gxwdAt1pTZ6F2N918JAoN1WoP4BquV6XwdjX9kSGjTXiAkMNkw2dGb5-zd9Y2c8CdarAlDKFMA",
    gallery: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC_L7Hgz-cvgXPZ-89tzv1Q6-OwkjJY3orrJAH2Ci37LMsQAT1ilLUpoOJwwekWUON3L8fv69YW8VRgmTVuh3EFmqXcLTe6IMPubbTfvecxFZvz7DADTmq5Sw35a8CKTQ95LrjL9W7igbVocs_c4qEou5SeNp8XyzFmD-U257F55tl6gxwdAt1pTZ6F2N918JAoN1WoP4BquV6XwdjX9kSGjTXiAkMNkw2dGb5-zd9Y2c8CdarAlDKFMA"
    ],
    perfumerQuote: {
      text: "Inspired by the sunrise over Kanchenjunga—a sensation of absolute weightless clarity.",
      author: "Master Perfumer, C. Vesper",
    },
    sourcing: {
      location: "Nilgiris & Himachal Pradesh",
      description: "High-altitude organic white tea leaves paired with cold-pressed Himalayan bergamot.",
    },
    vesselDetails: "Pristine clear architectural flacon catching prismatic natural sunlight.",
    ingredients: "Organic Grain Alcohol, Citrus Oils, Nilgiri Tea Absolute, Parfum, Limonene, Linalool, Citral.",
    featured: true,
  },
  {
    id: "sandalwood-blush",
    slug: "sandalwood-blush",
    name: "Mysore Chandan (Sandalwood Blush)",
    subtitle: "Eau de Parfum Royale",
    category: "Amber",
    rating: 4.9,
    reviewsCount: 165,
    shortDescription: "Creamy Mysore Sandalwood, Ceylon cinnamon, Kashmiri saffron, and benzoin tears.",
    description: "Mysore Chandan is the pinnacle of Indian perfumery heritage. Crafted from genuine Santalum Album (Mysore Sandalwood), this intoxicating elixir blends spicy cinnamon bark, sacred saffron filaments, red rose absolute, and warm benzoin resins. Exceptionally smooth, creamy, and divine.",
    variants: [
      { size: "50ml", price: 2999, inStock: true },
      { size: "100ml", price: 4599, inStock: true },
    ],
    defaultPrice: 2999,
    primaryNotes: ["Mysore Chandan", "Kashmir Kesar (Saffron)", "Ceylon Cinnamon"],
    notesPyramid: {
      top: ["Kashmir Kesar", "Ceylon Cinnamon Bark", "Golden Cumin"],
      heart: ["Red Rose Absolute", "Ylang Ylang", "Madurai Jasmine"],
      base: ["Pure Mysore Sandalwood", "Benzoin Resin", "Cedarwood", "Amber"],
    },
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA5yUzubyrzr06z0h0_KNjuBLYf2vaZ8c1qcyDE4s8tDe-EWlwTiEbUH6sN1Twf6wh0NpJ-ocsiFtqUcZnIU9wyhL_N8HLdvMFsyqnjktHYtCBLRy9qaIlMUPTQ9NIzUqvGo1AYNHQ_Kg0vNM3wgvzWEHqaRYbrW0TXi4Obn0Eqj-UpIDSnVVMsd68Pu7YsnPNMVFBa_IzU1qxC7Sr6EnqOWG9ulKJrqp2wMziPhaaDEwZwsSGBG22R1g",
    gallery: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA5yUzubyrzr06z0h0_KNjuBLYf2vaZ8c1qcyDE4s8tDe-EWlwTiEbUH6sN1Twf6wh0NpJ-ocsiFtqUcZnIU9wyhL_N8HLdvMFsyqnjktHYtCBLRy9qaIlMUPTQ9NIzUqvGo1AYNHQ_Kg0vNM3wgvzWEHqaRYbrW0TXi4Obn0Eqj-UpIDSnVVMsd68Pu7YsnPNMVFBa_IzU1qxC7Sr6EnqOWG9ulKJrqp2wMziPhaaDEwZwsSGBG22R1g"
    ],
    sourcing: {
      location: "Mysore, Karnataka & Pampore, Kashmir",
      description: "Government-certified aged Mysore heartwood distilled in traditional copper vessels.",
    },
    vesselDetails: "Frosted nude blush glass bottle with polished royal gold cap.",
    ingredients: "Organic Grain Alcohol, Santalum Album Oil, Saffron Extract, Parfum, Farnesol, Eugenol, Cinnamal.",
    featured: false,
  },
  {
    id: "neroli-portofino",
    slug: "neroli-portofino",
    name: "Madurai Mogra (Neroli Royale)",
    subtitle: "Eau de Parfum",
    category: "Fresh",
    rating: 4.8,
    reviewsCount: 118,
    shortDescription: "Freshly blossomed Madurai Jasmine Sambac, sparkling neroli, and sweet orange blossom.",
    description: "Inspired by the divine jasmine markets of Madurai. Lush white Mogra blossoms picked at twilight blend with sparkling neroli blossoms, holy basil, and warm coastal amber. Ineffably elegant, auspicious, and radiant.",
    variants: [
      { size: "50ml", price: 2199, inStock: true },
      { size: "100ml", price: 3299, inStock: true },
    ],
    defaultPrice: 2199,
    primaryNotes: ["Madurai Mogra (Jasmine)", "Orange Blossom", "Coastal Amber"],
    notesPyramid: {
      top: ["Sweet Neroli", "Indian Mandarin", "Crushed Mint Leaves"],
      heart: ["Madurai Jasmine Sambac (Mogra)", "Orange Blossom Water", "Tuberose"],
      base: ["Warm Amber", "Blonde Sandalwood", "Musk"],
    },
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB_ySJwqkqRmry9rX3ic7fNn2u9yIoLOHiv7a264F_mdZgYChXW54P0OC08qhILzyt3rlu07ZObqa0sx4ee87b5ePpYPH477GZNGjzOg495mBRjpZtFBAFyrVv6ijtSxB3fG-n-CGZvctkRFTfgbpped_PZ3qwVYNrt49GMWeEMtb4AjUo-3yh3wuS5Lx6N33ZPe7CgvW4tYSscaqqrwginlCIjZI8jQ1SRkDzRnrSjZCPP-Cwa1sUY0Q",
    gallery: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB_ySJwqkqRmry9rX3ic7fNn2u9yIoLOHiv7a264F_mdZgYChXW54P0OC08qhILzyt3rlu07ZObqa0sx4ee87b5ePpYPH477GZNGjzOg495mBRjpZtFBAFyrVv6ijtSxB3fG-n-CGZvctkRFTfgbpped_PZ3qwVYNrt49GMWeEMtb4AjUo-3yh3wuS5Lx6N33ZPe7CgvW4tYSscaqqrwginlCIjZI8jQ1SRkDzRnrSjZCPP-Cwa1sUY0Q"
    ],
    sourcing: {
      location: "Madurai, Tamil Nadu",
      description: "GI-tagged Madurai Malli (Jasmine Sambac) harvested before sunrise.",
    },
    vesselDetails: "Luminous azure glass bottle reflecting pure morning radiance.",
    ingredients: "Organic Grain Alcohol, Jasmine Sambac Absolute, Citrus Oils, Parfum, Limonene, Linalool, Geraniol.",
    featured: false,
  },
  {
    id: "oud-wood",
    slug: "oud-wood",
    name: "Deodar Royale (Oud Wood)",
    subtitle: "Eau de Parfum",
    category: "Woody",
    rating: 4.9,
    reviewsCount: 97,
    shortDescription: "Himalayan Deodar Cedarwood, green cardamom, smoked oud, and tonka bean.",
    description: "An homage to the sacred cedar groves of the Himalayas. Rich aromatic Deodar cedarwood weaves through green Idukki cardamom, rare oud wood, and warm vanilla tonka beans to create a comforting, regal woody warmth.",
    variants: [
      { size: "50ml", price: 2399, inStock: true },
      { size: "100ml", price: 3699, inStock: true },
    ],
    defaultPrice: 2399,
    primaryNotes: ["Himalayan Deodar", "Idukki Cardamom", "Smoked Oud"],
    notesPyramid: {
      top: ["Idukki Green Cardamom", "Black Pepper", "Rosewood"],
      heart: ["Himalayan Deodar Cedar", "Oud Wood", "Vetiver"],
      base: ["Tonka Bean", "Madagascar Vanilla", "Amber Resin"],
    },
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDDD6D4u34h_VKDARS59SxFYidVQ2Xwc4V6aJcjGjn2CdHaDccr5SgGrDTGl90sZCDiXFXStoGICPn1Q0uNStn9isfN4cs9bNLUIw6NyjHsPJiL4HrKCBmj3gwtWMJ2m7NyO_CWvZIcBWNw1F2-yR2tURNj4UdPb4RUCAlDlDOmobdRP91OKOsYdcC6e1pmKf8T8mEU_91Rjt04CUKSrvi_V20XKrj2KfT7oW9SMeFrvmgW010hk71pjQ",
    gallery: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDDD6D4u34h_VKDARS59SxFYidVQ2Xwc4V6aJcjGjn2CdHaDccr5SgGrDTGl90sZCDiXFXStoGICPn1Q0uNStn9isfN4cs9bNLUIw6NyjHsPJiL4HrKCBmj3gwtWMJ2m7NyO_CWvZIcBWNw1F2-yR2tURNj4UdPb4RUCAlDlDOmobdRP91OKOsYdcC6e1pmKf8T8mEU_91Rjt04CUKSrvi_V20XKrj2KfT7oW9SMeFrvmgW010hk71pjQ"
    ],
    sourcing: {
      location: "Shimla, Himachal Pradesh & Idukki, Kerala",
      description: "Sustainably distilled Himalayan Deodar pine and sun-dried Kerala cardamom pods.",
    },
    vesselDetails: "Dark smoked flacon with brushed golden brass collar.",
    ingredients: "Organic Grain Alcohol, Cedarwood Oil, Cardamom Oil, Parfum, Linalool, Hydroxycitronellal, Coumarin.",
    featured: false,
  }
];

export function getProductBySlug(slug?: string): Product | undefined {
  if (!slug) return undefined;
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((p) => p.featured);
}
