import styles from "./Header.module.css";

function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5.5 8.5h13l-1 11h-11l-1-11Z" />
      <path d="M9 9V6.5a3 3 0 0 1 6 0V9" />
    </svg>
  );
}

export function Header({ cartCount }: { cartCount: number }) {
  return (
    <header className={styles.header}>
      <a className={styles.brand} href="#" aria-label="RK Business, accueil">
        <span className={styles.brandMark}>RK</span>
        <span>BUSINESS</span>
      </a>
      <nav className={styles.nav} aria-label="Navigation principale">
        <a className={styles.active} href="#collection">Collection</a>
        <a href="#univers">Univers</a>
        <a href="#maison">La maison</a>
      </nav>
      <a
        className={styles.bag}
        href="#panier"
        aria-label={`Votre sélection, ${cartCount} ${cartCount === 1 ? "article" : "articles"}`}
      >
        <BagIcon />
        <span>{cartCount}</span>
      </a>
    </header>
  );
}
