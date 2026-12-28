export type ProductCategory =
  | "Floraux"
  | "Boisés"
  | "Frais"
  | "Orientaux"
  | "Gourmands";

export type Product = {
  name: string;
  brand: string;
  category: ProductCategory;
  family: string;
  description: string;
  price: string;
  volume: string;
  image: string;
  imageAlt: string;
  badge?: string;
};

export const products: Product[] = [
  {
    name: "Éclat de Rose",
    brand: "RK Business",
    category: "Floraux",
    family: "Floral · Musqué",
    description: "La délicatesse de la rose, relevée d'un voile lumineux.",
    price: "89 €",
    volume: "50 ml",
    image: "/images/products/eclat-de-rose.jpg",
    imageAlt: "Flacon de parfum aux notes florales",
    badge: "Nouveauté",
  },
  {
    name: "Nuit Impériale",
    brand: "RK Business",
    category: "Orientaux",
    family: "Ambré · Épicé",
    description: "Un sillage enveloppant aux accents d'ambre et d'épices.",
    price: "112 €",
    volume: "50 ml",
    image: "/images/products/nuit-imperiale.jpg",
    imageAlt: "Flacon de parfum aux notes ambrées",
    badge: "Signature",
  },
  {
    name: "Bois de Minuit",
    brand: "RK Business",
    category: "Boisés",
    family: "Boisé · Fumé",
    description: "La profondeur du cèdre, adoucie par des notes chaudes.",
    price: "98 €",
    volume: "50 ml",
    image: "/images/products/bois-de-minuit.jpg",
    imageAlt: "Flacon de parfum aux notes boisées",
  },
  {
    name: "Brume Marine",
    brand: "RK Business",
    category: "Frais",
    family: "Frais · Aquatique",
    description: "Une fraîcheur cristalline inspirée des embruns du matin.",
    price: "76 €",
    volume: "50 ml",
    image: "/images/products/brume-marine.jpg",
    imageAlt: "Flacon de parfum frais et lumineux",
  },
  {
    name: "Vanille Noire",
    brand: "RK Business",
    category: "Gourmands",
    family: "Gourmand · Vanillé",
    description: "Une vanille charnelle, nuancée de bois et de douceur.",
    price: "104 €",
    volume: "50 ml",
    image: "/images/products/vanille-noire.jpg",
    imageAlt: "Flacon de parfum aux notes gourmandes et vanillées",
  },
];
