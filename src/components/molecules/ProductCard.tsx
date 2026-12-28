import { ProductImage } from "@/components/atoms/ProductImage";
import type { Product } from "@/data/products";
import styles from "./ProductCard.module.css";

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.visual}>
        {product.badge && <span className={styles.badge}>{product.badge}</span>}
        <ProductImage
          src={product.image}
          alt={product.imageAlt}
          sizes="(max-width: 640px) 74vw, (max-width: 900px) 45vw, 40vw"
          className={styles.productImage}
        />
        <button
          type="button"
          className={styles.quickAdd}
          aria-label={`Ajouter ${product.name} au panier, ${product.price}`}
          onClick={() => onAdd(product)}
        >
          Ajouter à ma sélection <span aria-hidden="true">+</span>
        </button>
      </div>
      <div className={styles.details}>
        <div className={styles.productCopy}>
          <p className={styles.brand}>{product.brand}</p>
          <h3>{product.name}</h3>
          <p className={styles.family}>{product.family}</p>
        </div>
        <p className={styles.price}>{product.price}</p>
      </div>
      <p className={styles.description}>{product.description}</p>
      <div className={styles.meta}>
        <span>{product.category}</span>
        <span>{product.volume}</span>
      </div>
    </article>
  );
}
