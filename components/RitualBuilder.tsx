"use client";

import { useMemo, useState } from "react";
import {
  formatPrice,
  products,
  rituals,
  type Product,
} from "@/lib/data";
import { useCart } from "@/components/CartProvider";
import {
  ArrowRightIcon,
  CheckIcon,
  FlaskIcon,
  PlusIcon,
} from "@/components/Icons";
import styles from "./RitualBuilder.module.css";

const PHASE_BY_SLUG: Record<string, string> = {
  "essence-florale-micro-exfoliante": "Preparation",
  "elixir-botanique-n04": "Active Concentrate",
  "creme-regeneratrice-supreme": "Lipid Seal",
  "baume-regard-liftant": "Eye Contour",
};

const DISPLAY_ORDER = [
  "essence-florale-micro-exfoliante",
  "elixir-botanique-n04",
  "creme-regeneratrice-supreme",
  "baume-regard-liftant",
];

const selectable = [...products].sort(
  (a, b) => DISPLAY_ORDER.indexOf(a.slug) - DISPLAY_ORDER.indexOf(b.slug),
);

export function RitualBuilder() {
  const { addItem } = useCart();
  const [ritualId, setRitualId] = useState(rituals[0].id);
  const [custom, setCustom] = useState(false);
  const [selected, setSelected] = useState<string[]>(
    rituals[0].productSlugs,
  );

  const ritual = rituals.find((entry) => entry.id === ritualId) ?? rituals[0];
  const chosen = useMemo(
    () =>
      selected
        .map((slug) => products.find((product) => product.slug === slug))
        .filter((product): product is Product => Boolean(product)),
    [selected],
  );
  const fullPrice = chosen.reduce((sum, product) => sum + product.price, 0);
  const ritualPrice = Math.round(fullPrice * 0.85 * 100) / 100;
  const complete = chosen.length >= 2;

  function chooseRitual(id: string) {
    const next = rituals.find((entry) => entry.id === id);
    if (!next) return;
    setRitualId(id);
    setCustom(false);
    setSelected(next.productSlugs);
  }

  function toggleProduct(slug: string) {
    setCustom(true);
    setSelected((current) => {
      if (current.includes(slug)) {
        return current.filter((entry) => entry !== slug);
      }
      if (current.length >= 3) return current;
      return [...current, slug];
    });
  }

  function addRitual() {
    if (!complete) return;
    const prices = chosen.map(
      (product) => Math.round(product.price * 0.85 * 100) / 100,
    );
    const difference =
      Math.round(
        (ritualPrice - prices.reduce((sum, price) => sum + price, 0)) * 100,
      ) / 100;
    prices[prices.length - 1] =
      Math.round((prices[prices.length - 1] + difference) * 100) / 100;
    chosen.forEach((product, index) => {
      addItem({
        productId: product.slug,
        slug: product.slug,
        name: product.name,
        volume: product.volume,
        price: prices[index],
        listPrice: product.price,
        image: product.image,
        alt: product.imageAlt,
        note: "Ritual privilege −15%",
      });
    });
  }

  return (
    <div className={styles.widget}>
      <div className={styles.controls}>
        <div className={styles.block}>
          <p className={styles.stepLabel} id="concern-label">
            1. Skin Concern
          </p>
          <div
            className={styles.concerns}
            role="group"
            aria-labelledby="concern-label"
          >
            {rituals.map((entry) => (
              <button
                key={entry.id}
                className={`${styles.concern} ${
                  !custom && ritualId === entry.id ? styles.concernActive : ""
                }`}
                type="button"
                aria-pressed={!custom && ritualId === entry.id}
                onClick={() => chooseRitual(entry.id)}
              >
                <span className={styles.concernTitle}>{entry.label}</span>
                <span className={styles.concernNote}>{entry.note}</span>
              </button>
            ))}
          </div>
        </div>

        <div className={styles.block}>
          <div className={styles.productLabelRow}>
            <p className={styles.stepLabel} id="formulation-label">
              2. Compose Your Ritual
            </p>
            <span className={styles.selectionCount}>
              {chosen.length} / 3
            </span>
          </div>
          <div
            className={styles.products}
            role="group"
            aria-labelledby="formulation-label"
          >
            {selectable.map((product) => {
              const isOn = selected.includes(product.slug);
              const isFull = !isOn && chosen.length >= 3;
              return (
                <label
                  key={product.slug}
                  className={`${styles.product} ${
                    isOn ? styles.productOn : ""
                  } ${isFull ? styles.productDisabled : ""}`}
                >
                  <input
                    className={styles.checkbox}
                    type="checkbox"
                    checked={isOn}
                    disabled={isFull}
                    onChange={() => toggleProduct(product.slug)}
                  />
                  <span className={styles.fakeCheck} aria-hidden="true">
                    {isOn ? <CheckIcon size={12} /> : null}
                  </span>
                  <span className={styles.productText}>
                    <span className={styles.productName}>{product.name}</span>
                    <span className={styles.productMeta}>
                      {product.category} · {formatPrice(product.price)}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
          <p className={styles.helper}>
            Select two or three formulations. Your 15% ritual privilege is
            applied automatically.
          </p>
        </div>

        <div className={styles.info}>
          <FlaskIcon size={20} />
          <p>
            AUREL formulas work synergistically: cellular vectors enhance the
            absorption of subsequent steps by 34%.
          </p>
        </div>
      </div>

      <div className={styles.result}>
        <div className={styles.resultHead}>
          <div>
            <span className={styles.resultEyebrow}>
              Your Bespoke Protocol
            </span>
            <h3 className={styles.resultTitle}>
              {custom
                ? "Ritual: Your Custom Cellular Protocol"
                : ritual.title}
            </h3>
          </div>
          <span className={styles.phasePill}>
            {complete ? `${chosen.length} Phases` : "2–3 Phases"}
          </span>
        </div>

        <ol className={styles.steps}>
          {chosen.length === 0 ? (
            <li className={styles.stepsEmpty}>
              Select at least two formulations to compose your protocol.
            </li>
          ) : (
            chosen.map((product, index) => (
              <li className={styles.step} key={product.slug}>
                <span className={styles.stepNumber}>{index + 1}</span>
                <div className={styles.stepText}>
                  <span className={styles.stepPhase}>
                    {PHASE_BY_SLUG[product.slug] ?? "Final Phase"}
                  </span>
                  <span className={styles.stepName}>{product.name}</span>
                  <span className={styles.stepSize}>{product.volume}</span>
                </div>
                <span className={styles.stepPrice}>
                  {formatPrice(product.price)}
                </span>
              </li>
            ))
          )}
        </ol>

        <div className={styles.summary}>
          <div className={styles.priceBlock}>
            {complete ? (
              <div className={styles.priceRow}>
                <span className={styles.oldPrice}>
                  {formatPrice(fullPrice)}
                </span>
                <span className={styles.newPrice}>
                  {formatPrice(ritualPrice)}
                </span>
                <span className={styles.save}>Save 15%</span>
              </div>
            ) : (
              <div className={styles.priceRow}>
                <span className={styles.newPrice}>
                  {formatPrice(fullPrice)}
                </span>
              </div>
            )}
            <p className={styles.summaryNote}>
              {complete
                ? "Includes complimentary express delivery & 3 bespoke samples"
                : "Add one more formulation to unlock the 15% ritual privilege"}
            </p>
          </div>
          <button
            className={`btn btnPrimary ${styles.addButton}`}
            type="button"
            onClick={addRitual}
            disabled={!complete}
          >
            <PlusIcon size={15} />
            Purchase Ritual Set
            <ArrowRightIcon size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
