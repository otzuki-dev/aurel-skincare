"use client";

import Link from "next/link";
import { formatPrice, type Product } from "@/lib/data";
import { useCart } from "@/components/CartProvider";
import { PlusIcon, StarIcon } from "@/components/Icons";
import styles from "./ProductCard.module.css";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const size = product.sizes[0];

  function addToBag() {
    addItem({
      productId: product.slug,
      slug: product.slug,
      name: product.name,
      volume: product.volume,
      price: size.price,
      image: product.image,
      alt: product.imageAlt,
    });
  }

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <Link
          className={styles.imageLink}
          href={`/products/${product.slug}`}
          aria-label={`View ${product.name}`}
        >
          <img
            className={styles.image}
            src={product.image}
            alt={product.imageAlt}
            width={512}
            height={279}
            loading="lazy"
          />
        </Link>
        {product.badge ? (
          <span
            className={`${styles.badge} ${
              product.badge === "Clinical Favourite" ? styles.badgeSage : ""
            }`}
          >
            {product.badge}
          </span>
        ) : null}
      </div>

      <div className={styles.body}>
        <div className={styles.meta}>
          <span>{product.volume}</span>
          <span className={styles.rating}>
            <StarIcon size={12} />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <h3 className={styles.name}>
          <Link href={`/products/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className={styles.description}>{product.description}</p>
        <span className={styles.active}>
          {product.benefits.slice(0, 2).join(" + ")}
        </span>
      </div>

      <div className={styles.foot}>
        <span className={styles.price}>{formatPrice(product.price)}</span>
        <button
          className={`btn btnPrimary btnSmall ${styles.add}`}
          type="button"
          onClick={addToBag}
          aria-label={`Add ${product.name} to bag`}
        >
          <PlusIcon size={13} />
          Add to Bag
        </button>
      </div>
    </article>
  );
}
