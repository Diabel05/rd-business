import { ProductCard } from "@/components/molecules/ProductCard";
import type { Product } from "@/data/products";
import styles from "./ProductGrid.module.css";

type ProductGridProps = {
  products: Product[];
  onAdd: (product: Product) => void;
};

export function ProductGrid({ products, onAdd }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <p className={styles.empty}>
        Aucune création dans cette famille pour le moment.
      </p>
    );
  }

  return (
    <div className={styles.grid} aria-label="Parfums de la collection">
      {products.map((product) => (
        <ProductCard key={product.name} product={product} onAdd={onAdd} />
      ))}
    </div>
  );
}
