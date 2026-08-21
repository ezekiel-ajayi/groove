import stelite from "../assets/satellite.png";
import longshore from "../assets/longshore-floor-stander.png";
import enberpowered from "../assets/enber-powered.png";
import tideline from "../assets/tideline-wireless.png";
import longback from "../assets/open-backs.png";


export const PRODUCTS = [



  {
    id: 1,
    slug: "meridian-belt-drive",
    name: "Meridian Belt-Drive",
    category: "Turntables",
    price: 449,
    rating: 4.8,
    reviews: 212,
    tag: "Bestseller",
    stock: 14,
    image:
      "https://upscaleaudio.com/cdn/shop/products/Dr_Feickert_Volare_Turntable_Walnut_Front_2048x2048_6a9911de-20eb-4445-a66e-4a35eef919df.jpg?v=1741631917&width=1946",
    desc: "A hand-balanced belt-drive turntable with a solid walnut plinth and a felt mat that keeps surface noise honest.",
  },

  {
    id: 2,
    slug: "lowlight-direct-drive",
    name: "Lowlight Direct-Drive",
    category: "Turntables",
    price: 899,
    rating: 4.9,
    reviews: 96,
    tag: "New",
    stock: 6,
    image:
      "https://commons.wikimedia.org/wiki/Special:Redirect/file/Technics_SL-1200GR_turntable%2C_without_magnetic_cartridge.jpg",
    desc: "Broadcast-grade torque in a living-room body. Quartz-locked speed, removable headshell, dead-quiet bearing.",
  },

  {
    id: 3,
    slug: "satellite-mini-deck",
    name: "Satellite Mini Deck",
    category: "Turntables",
    price: 219,
    rating: 4.3,
    reviews: 340,
    tag: null,
    stock: 22,
    image:stelite,
    desc: "A compact starter deck for small rooms — pre-fitted cartridge, built-in preamp, no fuss.",
  },

  {
    id: 4,
    slug: "fielding-open-backs",
    name: "Fielding Open-Backs",
    category: "Headphones",
    price: 329,
    rating: 4.7,
    reviews: 501,
    tag: "Bestseller",
    stock: 18,
    image:longback,
    desc: "Open-back planar drivers tuned for long listening sessions. Breathable, wide, and unusually forgiving of bad mixes.",
  },

  {
    id: 5,
    slug: "cinder-closed-backs",
    name: "Cinder Closed-Backs",
    category: "Headphones",
    price: 259,
    rating: 4.5,
    reviews: 188,
    tag: null,
    stock: 0,
    image:
      "https://m.media-amazon.com/images/I/614lAIO5wfL._AC_SL1500_.jpg",
    desc: "Closed-back comfort with a low-end that doesn't apologize. Built for late-night listening without the leak.",
  },

  {
    id: 6,
    slug: "tideline-wireless",
    name: "Tideline Wireless",
    category: "Headphones",
    price: 189,
    rating: 4.2,
    reviews: 264,
    tag: "Sale",
    stock: 31,
    image: tideline,
    desc: "40-hour battery, adaptive noise cancelling, and a fold-flat hinge that survives the bottom of a bag.",
  },

  {
    id: 7,
    slug: "harbor-bookshelf-pair",
    name: "Harbor Bookshelf Pair",
    category: "Speakers",
    price: 599,
    rating: 4.8,
    reviews: 143,
    tag: "New",
    stock: 9,
    image:
      "https://m.media-amazon.com/images/I/71hkZNXqELL._AC_SL1500_.jpg",
    desc: "Two-way bookshelf monitors with a birch cabinet. Pairs beautifully with a modest amp and a small room.",
  },

  {
    id: 8,
    slug: "ember-powered-monitors",
    name: "Ember Powered Monitors",
    category: "Speakers",
    price: 349,
    rating: 4.4,
    reviews: 176,
    tag: null,
    stock: 12,
    image:enberpowered,
    desc: "Active near-field monitors with built-in amplification — plug in a source and you're listening in a minute.",
  },

  {
    id: 9,
    slug: "longshore-floor-standers",
    name: "Longshore Floor Standers",
    category: "Speakers",
    price: 1299,
    rating: 4.9,
    reviews: 58,
    tag: "Bestseller",
    stock: 3,
    image:longshore,
    desc: "Full-range floor standers built for a real listening room. Deep low end, wide sweet spot, walnut veneer.",
  },

  {
    id: 10,
    slug: "cartridge-upgrade-kit",
    name: "Cartridge Upgrade Kit",
    category: "Accessories",
    price: 89,
    rating: 4.6,
    reviews: 312,
    tag: null,
    stock: 47,
    image:
      "https://www.audio-technica.com/en-us/at-vm95e-h",
    desc: "A moving-magnet cartridge and headshell weight set that noticeably tightens tracking on budget tonearms.",
  },

  {
    id: 11,
    slug: "anti-static-record-brush",
    name: "Anti-Static Record Brush",
    category: "Accessories",
    price: 29,
    rating: 4.5,
    reviews: 620,
    tag: null,
    stock: 84,
    image:
      "https://skylabsaudio.com/cdn/shop/files/Skylabs-Record-Brush.jpg?v=1761164429&width=1946",
    desc: "Carbon-fiber bristles that lift dust without grinding it into the groove. A five-second ritual before every side.",
  },

  {
    id: 12,
    slug: "isolation-feet-set-of-4",
    name: "Isolation Feet, Set of 4",
    category: "Accessories",
    price: 59,
    rating: 4.1,
    reviews: 97,
    tag: "Sale",
    stock: 0,
    image:
      "https://www.mnpctech.com/products/copy-of-ar-acoustic-research-large-1-75-turntable-isolation-feet-set-of-four",
    desc: "Decouples your deck from a shaky shelf or a suspended floor. Cuts feedback on bass-heavy pressings.",
  },

  {
    id: 13,
    slug: "phono-preamp-duo",
    name: "Phono Preamp, Duo",
    category: "Accessories",
    price: 149,
    rating: 4.6,
    reviews: 154,
    tag: "New",
    stock: 26,
    image:
      "https://www.treoo.com/product/ifi-zen-phono-preamplifier-phono-stage",
    desc: "A clean two-channel phono stage for decks without a built-in preamp. Warms things up without fogging detail.",
  },

  {
    id: 14,
    slug: "solstice-earbuds",
    name: "Solstice Earbuds",
    category: "Headphones",
    price: 129,
    rating: 4.0,
    reviews: 233,
    tag: null,
    stock: 40,
    image:
      "https://m.media-amazon.com/images/I/31P4f58o2kL._AC_.jpg",
    desc: "True-wireless earbuds with a warmer tuning than most — made for commutes, not critical listening.",
  },
];

export const getProductById = (id) =>
  PRODUCTS.find((p) => String(p.id) === String(id));

export const getRelatedProducts = (product, limit = 4) =>
  PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id,
  ).slice(0, limit);