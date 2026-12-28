"use client";

import Image from "next/image";
import { useState } from "react";
import { Header } from "@/components/molecules/Header";
import { ProductFilters } from "@/components/molecules/ProductFilters";
import { ProductGrid } from "@/components/organisms/ProductGrid";
import { products, type Product, type ProductCategory } from "@/data/products";
import styles from "./page.module.css";

export default function Home() {
  const [category, setCategory] = useState<ProductCategory | "Tous">("Tous");
  const [cartCount, setCartCount] = useState(0);
  const [cartMessage, setCartMessage] = useState("");

  const visibleProducts =
    category === "Tous"
      ? products
      : products.filter((product) => product.category === category);

  function addToCart(product: Product) {
    setCartCount((count) => count + 1);
    setCartMessage(`${product.name} ajouté à votre sélection.`);
  }

  return (
    <>
      <Header cartCount={cartCount} />
      <main>
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Collection 2026 <span /></p>
            <h1 id="hero-title">L&apos;élégance<br />a son parfum.</h1>
            <p className={styles.heroText}>
              Des essences choisies pour celles et ceux qui préfèrent laisser
              une empreinte, plutôt qu&apos;un mot.
            </p>
            <a className={styles.primaryLink} href="#collection">
              Découvrir la collection <span aria-hidden="true">↗</span>
            </a>
            <p className={styles.heroNote}>L&apos;art de se révéler, depuis toujours.</p>
          </div>
          <div className={styles.heroVisual}>
            <Image
              src="/images/products/hero-parfum.jpg"
              alt="Flacon de parfum mis en scène dans une lumière douce"
              fill
              priority
              sizes="(max-width: 700px) 100vw, 55vw"
              className={styles.heroImage}
            />
            <span className={styles.imageIndex}>01 / 05</span>
            <p className={styles.imageCaption}>Une présence qui demeure.</p>
          </div>
          <div className={styles.heroVertical} aria-hidden="true">
            RK BUSINESS — PARFUMERIE DE CARACTÈRE
          </div>
        </section>

        <div className={styles.signature} aria-label="Les signatures RK Business">
          <span>Des matières choisies</span>
          <span className={styles.signatureMark} aria-hidden="true">✳</span>
          <span>Des sillages singuliers</span>
          <span className={styles.signatureMark} aria-hidden="true">✳</span>
          <span>Une élégance libre</span>
        </div>

        <section className={styles.collection} id="collection" aria-labelledby="collection-title">
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.eyebrow}>Le vestiaire olfactif</p>
              <h2 id="collection-title">La collection</h2>
            </div>
            <p className={styles.sectionIntro}>
              Cinq signatures pour vous raconter. À vous de choisir la vôtre.
            </p>
          </div>

          <ProductFilters selected={category} onSelect={setCategory} />
          <ProductGrid products={visibleProducts} onAdd={addToCart} />
          <p className={styles.srOnly} role="status" aria-live="polite">
            {cartMessage}
          </p>
          <p className={styles.collectionFootnote}>
            {visibleProducts.length.toString().padStart(2, "0")} créations
            <span aria-hidden="true"> — </span> imaginées pour durer.
          </p>
        </section>

        <section className={styles.story} id="univers" aria-labelledby="story-title">
          <div className={styles.storyVisual}>
            <Image
              src="/images/products/nuit-imperiale.jpg"
              alt="Composition parfumée aux tons profonds et chaleureux"
              fill
              sizes="(max-width: 700px) 100vw, 50vw"
              className={styles.storyImage}
            />
            <span className={styles.storySeal}>R<br />K</span>
          </div>
          <div className={styles.storyCopy}>
            <p className={styles.eyebrow}>Notre univers</p>
            <h2 id="story-title">Le parfum<br />comme une<br /><em>signature.</em></h2>
            <p>
              Chez RK Business, un parfum n&apos;est jamais un simple accessoire.
              C&apos;est un geste intime, une rencontre avec soi, une émotion qui
              accompagne chaque instant.
            </p>
            <a href="#maison" className={styles.textLink}>
              L&apos;esprit de la maison <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section className={styles.invitation} id="maison" aria-labelledby="invitation-title">
          <p className={styles.eyebrow}>Une attention singulière</p>
          <h2 id="invitation-title">Trouvez le parfum<br />qui vous ressemble.</h2>
          <a className={styles.primaryLink} href="#collection">
            Explorer nos créations <span aria-hidden="true">↗</span>
          </a>
        </section>
      </main>
      <footer className={styles.footer} id="panier">
        <div className={styles.footerTop}>
          <a className={styles.footerBrand} href="#" aria-label="RK Business, accueil">
            RK <span>BUSINESS</span>
          </a>
          <p>Le parfum est la forme la plus intense du souvenir.</p>
          <a className={styles.footerContact} href="mailto:contact@rk-business.fr">
            Nous écrire <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className={styles.footerBottom}>
          <span>© 2026 RK Business. Tous droits réservés.</span>
          <a href="#collection">La collection</a>
          <span>Une maison de parfums, une signature.</span>
        </div>
      </footer>
    </>
  );
}
