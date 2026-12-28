import type { ProductCategory } from "@/data/products";
import styles from "./ProductFilters.module.css";

const categories: Array<ProductCategory | "Tous"> = [
  "Tous",
  "Floraux",
  "Boisés",
  "Frais",
  "Orientaux",
  "Gourmands",
];

type ProductFiltersProps = {
  selected: ProductCategory | "Tous";
  onSelect: (category: ProductCategory | "Tous") => void;
};

export function ProductFilters({ selected, onSelect }: ProductFiltersProps) {
  return (
    <div className={styles.filters} aria-label="Filtrer par famille olfactive">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={styles.filter}
          aria-pressed={selected === category}
          onClick={() => onSelect(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
