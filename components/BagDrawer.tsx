"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import {
  formatPrice,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
} from "@/lib/data";
import { useCart } from "@/components/CartProvider";
import {
  ArrowRightIcon,
  BagIcon,
  CloseIcon,
  LeafIcon,
  LockIcon,
  MinusIcon,
  PlusIcon,
  ShieldIcon,
} from "@/components/Icons";
import styles from "./BagDrawer.module.css";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function BagDrawer() {
  const { isOpen, closeBag, lines, count, subtotal, setQty, removeLine } =
    useCart();
  const panelRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const panel = panelRef.current;
    const previous = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeBag();
        return;
      }
      if (event.key !== "Tab" || !panel) return;
      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(FOCUSABLE),
      ).filter((element) => element.offsetParent !== null);
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previous?.focus?.();
    };
  }, [isOpen, closeBag]);

  if (!isOpen) return null;

  const qualifies = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shipping = qualifies ? 0 : STANDARD_SHIPPING_FEE;
  const total = subtotal + shipping;
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div className={styles.root}>
      <button
        className={styles.backdrop}
        type="button"
        aria-label="Close bag"
        onClick={closeBag}
      />
      <aside
        ref={panelRef}
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="bag-title"
      >
        <div className={styles.head}>
          <div className={styles.headTop}>
            <div>
              <div className={styles.titleRow}>
                <h2 id="bag-title" className={styles.title}>
                  Panier &amp; Réserve
                </h2>
                <span className={styles.count}>
                  {count} {count === 1 ? "Item" : "Items"}
                </span>
              </div>
              <p className={styles.deliveryNote}>
                <LeafIcon size={14} />
                {qualifies
                  ? "Complimentary carbon-neutral delivery activated"
                  : `Add ${formatPrice(remaining)} for complimentary carbon-neutral delivery`}
              </p>
            </div>
            <button
              ref={closeRef}
              className={styles.close}
              type="button"
              aria-label="Close bag drawer"
              onClick={closeBag}
            >
              <CloseIcon />
            </button>
          </div>

          <div className={styles.progressBox}>
            <div className={styles.progressRow}>
              <span className={styles.progressLabel}>
                {qualifies ? (
                  <>
                    <LeafIcon size={14} /> Maison Shipping: Free
                  </>
                ) : (
                  "Maison Shipping"
                )}
              </span>
              <span className={styles.progressHint}>
                {qualifies
                  ? "Sample duo included with your reserve"
                  : `${formatPrice(remaining)} to complimentary delivery`}
              </span>
            </div>
            <div
              className={styles.track}
              role="progressbar"
              aria-label="Progress to complimentary delivery"
              aria-valuemin={0}
              aria-valuemax={FREE_SHIPPING_THRESHOLD}
              aria-valuenow={Math.min(subtotal, FREE_SHIPPING_THRESHOLD)}
              aria-valuetext={`${formatPrice(Math.min(subtotal, FREE_SHIPPING_THRESHOLD))} of ${formatPrice(FREE_SHIPPING_THRESHOLD)}`}
            >
              <span
                className={styles.trackFill}
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className={styles.trackLabels}>
              <span>0 €</span>
              <span className={qualifies ? styles.trackMet : undefined}>
                {formatPrice(FREE_SHIPPING_THRESHOLD)} · White-Glove
              </span>
            </div>
          </div>
        </div>

        <div className={styles.body}>
          {lines.length === 0 ? (
            <div className={styles.empty}>
              <span className={styles.emptyIcon}>
                <BagIcon size={28} />
              </span>
              <h3 className={styles.emptyTitle}>Your reserve is empty</h3>
              <p className={styles.emptyBody}>
                Compose your cellular protocol from the laboratory
                bestsellers. Every formula ships with a complimentary sample
                duo.
              </p>
              <Link
                className="btn btnPrimary"
                href="/#bestsellers"
                onClick={closeBag}
              >
                Explore Formulations
              </Link>
            </div>
          ) : (
            <ul className={styles.items}>
              {lines.map((line) => (
                <li className={styles.item} key={line.key}>
                  <Link
                    className={styles.itemImageWrap}
                    href={`/products/${line.slug}`}
                    onClick={closeBag}
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <img
                      className={styles.itemImage}
                      src={line.image}
                      alt=""
                      width={80}
                      height={96}
                    />
                  </Link>
                  <div className={styles.itemBody}>
                    <div className={styles.itemTop}>
                      <div className={styles.itemIdentity}>
                        <Link
                          className={styles.itemName}
                          href={`/products/${line.slug}`}
                          onClick={closeBag}
                        >
                          {line.name}
                        </Link>
                        <p className={styles.itemVolume}>{line.volume}</p>
                      </div>
                      <div className={styles.itemPrices}>
                        <span className={styles.itemPrice}>
                          {formatPrice(line.price * line.qty)}
                        </span>
                        {line.listPrice ? (
                          <span className={styles.itemListPrice}>
                            {formatPrice(line.listPrice * line.qty)}
                          </span>
                        ) : null}
                      </div>
                    </div>

                    {line.note ? (
                      <span className={styles.itemNote}>{line.note}</span>
                    ) : null}

                    <div className={styles.itemControls}>
                      <div className={styles.stepper}>
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${line.name}`}
                          onClick={() => setQty(line.key, line.qty - 1)}
                        >
                          <MinusIcon size={13} />
                        </button>
                        <span aria-live="polite">{line.qty}</span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${line.name}`}
                          onClick={() => setQty(line.key, line.qty + 1)}
                        >
                          <PlusIcon size={13} />
                        </button>
                      </div>
                      <button
                        className={styles.remove}
                        type="button"
                        onClick={() => removeLine(line.key)}
                        aria-label={`Remove ${line.name} from bag`}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {lines.length > 0 ? (
          <div className={styles.foot}>
            <div className={styles.totals}>
              <div className={styles.totalRow}>
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className={styles.totalRow}>
                <span>White-Glove Delivery</span>
                <span className={styles.free}>
                  {shipping === 0 ? "Complimentary" : formatPrice(shipping)}
                </span>
              </div>
              <div className={styles.grandRow}>
                <div>
                  <span className={styles.grandLabel}>Total Estimated</span>
                  <span className={styles.grandNote}>
                    Taxes &amp; import duties included
                  </span>
                </div>
                <span className={styles.grand}>{formatPrice(total)}</span>
              </div>
            </div>

            <Link
              className={styles.checkout}
              href="/checkout"
              onClick={closeBag}
            >
              <span className={styles.checkoutLeft}>
                <LockIcon size={17} />
                Proceed to Secure Checkout
              </span>
              <span className={styles.checkoutRight}>
                {formatPrice(total)}
                <ArrowRightIcon size={17} />
              </span>
            </Link>

            <div className={styles.assurances}>
              <span>
                <LockIcon size={13} /> 256-Bit SSL
              </span>
              <span>
                <ShieldIcon size={13} /> 30-Day Tolerance
              </span>
              <span>
                <LeafIcon size={13} /> Ecocert Cosmos
              </span>
            </div>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
