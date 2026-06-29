// Seed data shown on first load. After that, the admin's changes
// (stored in localStorage) take over for this browser.

export const SEED_PRODUCTS = [
  {
    id: "p1",
    name: "Estuary Linen Shirt",
    price: "₹2,450",
    description:
      "An easy, oversized linen shirt in a sand-washed weave. Breathes well in heat, softens with every wash, and layers over anything from swimwear to tailoring.",
    image: "",
    accent: "sand",
  },
  {
    id: "p2",
    name: "Tidewater Wide Trouser",
    price: "₹3,100",
    description:
      "A relaxed, high-rise trouser cut from brushed cotton twill. Deep pockets, a soft drape, and a length made for bare ankles and boat shoes alike.",
    image: "",
    accent: "sky",
  },
  {
    id: "p3",
    name: "Marine Knit Polo",
    price: "₹1,950",
    description:
      "Short-sleeve knit polo in a fine ribbed cotton. Holds its shape on warm days and looks just as easy buttoned up or left open over a tee.",
    image: "",
    accent: "marine",
  },
  {
    id: "p4",
    name: "Driftwood Overshirt",
    price: "₹3,650",
    description:
      "A heavier, textured overshirt in a warm clay tone — built for cooler evenings by the water. Two chest pockets, corozo buttons, garment-dyed for depth.",
    image: "",
    accent: "clay",
  },
  {
    id: "p5",
    name: "Lowtide Cotton Tee",
    price: "₹1,150",
    description:
      "Our heavyweight everyday tee in combed cotton. A slightly boxy fit, dropped shoulder, and a hand that gets better with every wear.",
    image: "",
    accent: "sand",
  },
  {
    id: "p6",
    name: "Harbour Linen Shorts",
    price: "₹1,750",
    description:
      "Mid-length linen shorts with a drawstring waist and deep side pockets. Cut for movement — beach to brunch without a second thought.",
    image: "",
    accent: "sky",
  },
];

export const SEED_REVIEWS = [
  {
    id: "r1",
    name: "Ananya R.",
    review:
      "The linen shirt is genuinely the most-worn thing in my closet now. Fits exactly like the photos and the fabric feels even better in person.",
  },
  {
    id: "r2",
    name: "Rohit K.",
    review:
      "Ordered on WhatsApp and the whole thing was so easy — sent my size, paid, and it was at my door in three days. Quality is way above the price.",
  },
  {
    id: "r3",
    name: "Meera S.",
    review:
      "Loved the colour palette of the whole collection. The Driftwood Overshirt has become my go-to for evenings. Already planning my next order.",
  },
  {
    id: "r4",
    name: "Kabir D.",
    review:
      "Was sceptical buying clothes over chat but Marina made it simple — quick replies, honest sizing advice, and the polo is excellent quality.",
  },
  {
    id: "r5",
    name: "Priya N.",
    review:
      "The trousers drape beautifully and don't crease like other linen blends I've tried. Customer service over WhatsApp was warm and quick too.",
  },
];

const PRODUCTS_KEY = "marina_products_v1";
const REVIEWS_KEY = "marina_reviews_v1";

export function loadProducts() {
  if (typeof window === "undefined") return SEED_PRODUCTS;
  try {
    const raw = window.localStorage.getItem(PRODUCTS_KEY);
    if (!raw) return SEED_PRODUCTS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length ? parsed : SEED_PRODUCTS;
  } catch {
    return SEED_PRODUCTS;
  }
}

export function saveProducts(products) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
}

export function loadReviews() {
  if (typeof window === "undefined") return SEED_REVIEWS;
  try {
    const raw = window.localStorage.getItem(REVIEWS_KEY);
    if (!raw) return SEED_REVIEWS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length ? parsed : SEED_REVIEWS;
  } catch {
    return SEED_REVIEWS;
  }
}

export function saveReviews(reviews) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews));
}

export function uid(prefix = "id") {
  return `${prefix}_${Date.now().toString(36)}_${Math.random()
    .toString(36)
    .slice(2, 8)}`;
}
