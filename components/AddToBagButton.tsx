"use client";

import { type Product } from "@/lib/data";
import { useCart } from "@/components/CartProvider";
import { BagIcon, PlusIcon } from "@/components/Icons";

export function AddToBagButton({
  product,
  label = "Add to Bag",
  className = "btn btnSage btnSmall",
  icon = "plus",
}: {
  product: Product;
  label?: string;
  className?: string;
  icon?: "plus" | "bag";
}) {
  const { addItem } = useCart();
  const size = product.sizes[0];
  const Icon = icon === "bag" ? BagIcon : PlusIcon;

  return (
    <button
      className={className}
      type="button"
      aria-label={`${label}: ${product.name}`}
      onClick={() =>
        addItem({
          productId: product.slug,
          slug: product.slug,
          name: product.name,
          volume: product.volume,
          price: size.price,
          image: product.image,
          alt: product.imageAlt,
        })
      }
    >
      <Icon size={14} />
      {label}
    </button>
  );
}
