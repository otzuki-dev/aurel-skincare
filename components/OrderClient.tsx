"use client";

import { asset } from "@/lib/asset";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  formatPrice,
  sampleOrder,
  type Order,
} from "@/lib/data";
import {
  ArrowRightIcon,
  BeakerIcon,
  CheckIcon,
  CopyIcon,
  GiftIcon,
  LeafIcon,
  LockIcon,
  MapPinIcon,
  ShieldIcon,
  SparkleIcon,
  TruckIcon,
  VideoIcon,
} from "@/components/Icons";
import styles from "./Order.module.css";

const ORDER_KEY = "aurel:order";

function isOrder(value: unknown): value is Order {
  if (!value || typeof value !== "object") return false;
  const order = value as Partial<Order>;
  return (
    typeof order.reference === "string" &&
    typeof order.email === "string" &&
    typeof order.firstName === "string" &&
    typeof order.lastName === "string" &&
    typeof order.createdAt === "string" &&
    typeof order.subtotal === "number" &&
    typeof order.discount === "number" &&
    typeof order.shipping === "number" &&
    typeof order.tax === "number" &&
    typeof order.total === "number" &&
    typeof order.last4 === "string" &&
    Array.isArray(order.items) &&
    order.items.every(
      (item) =>
        Boolean(item) &&
        typeof item.name === "string" &&
        typeof item.slug === "string" &&
        typeof item.volume === "string" &&
        typeof item.price === "number" &&
        typeof item.qty === "number" &&
        typeof item.image === "string",
    )
  );
}

function parisDate(base: Date, offsetDays: number, monthStyle: "long" | "short" = "short") {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: monthStyle,
    year: "numeric",
    timeZone: "Europe/Paris",
  }).format(new Date(base.getTime() + offsetDays * 86_400_000));
}

function parisTime(base: Date, offsetMinutes = 0) {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Europe/Paris",
  }).format(new Date(base.getTime() + offsetMinutes * 60_000));
}

export function OrderClient() {
  const [order, setOrder] = useState<Order>(sampleOrder);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(ORDER_KEY);
      if (!raw) return;
      const parsed: unknown = JSON.parse(raw);
      if (isOrder(parsed)) setOrder(parsed);
    } catch {
      // A malformed or blocked dossier falls back to the Maison sample.
    }
  }, []);

  const base = new Date(order.createdAt);
  const safeBase = Number.isNaN(base.getTime()) ? new Date() : base;
  const createdDay = parisDate(safeBase, 0, "long");
  const arrivalDay = parisDate(safeBase, 2, "long");
  const tomorrow = parisDate(safeBase, 1, "long");
  const nowTime = parisTime(safeBase);
  const sealTime = parisTime(safeBase, 28);
  const fullName = `${order.firstName} ${order.lastName}`.trim();
  const formulaCount = order.items.reduce((sum, item) => sum + item.qty, 0);
  const hasSubscription = order.items.some((item) =>
    item.note?.toLowerCase().includes("auto-replenish"),
  );
  const transaction = `TXN-FR-${order.reference.replace(/\D/g, "").slice(-7)}-${order.last4}`;
  const shippingLabel =
    order.shippingMethod === "express"
      ? "Courrier Express Paris"
      : "Maison White-Glove Carbon-Neutral Courier";

  async function copyReference() {
    try {
      await navigator.clipboard.writeText(order.reference);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className={styles.page}>
      <div className={`${styles.inner} shell`}>
        <nav className={styles.continuity} aria-label="Checkout progress">
          {["Shipping", "Delivery", "Payment", "Confirmation"].map(
            (label, index) => {
              const current = index === 3;
              return (
                <span
                  className={`${styles.continuityStep} ${
                    current ? styles.continuityCurrent : ""
                  }`}
                  key={label}
                >
                  <span className={styles.continuityDot}>
                    <CheckIcon size={9} />
                  </span>
                  {index + 1}. {label}
                  {index < 3 ? (
                    <span className={styles.continuitySlash} aria-hidden="true">
                      /
                    </span>
                  ) : null}
                </span>
              );
            },
          )}
        </nav>

        <section className={styles.heroCard} aria-labelledby="order-title">
          <div className={styles.heroTop}>
            <div className={styles.heroStatus}>
              <span className={styles.statusPill}>
                <span className={styles.statusDot} aria-hidden="true" />
                Order Confirmed &amp; Secured
              </span>
              <span className={styles.atelier}>Maison Atelier Paris</span>
            </div>
            <div className={styles.heroActions}>
              <span className={styles.reference}>
                Ref:
                <strong>{order.reference}</strong>
                <button
                  type="button"
                  onClick={copyReference}
                  aria-label="Copy order reference"
                  title="Copy reference"
                >
                  {copied ? (
                    <CheckIcon size={14} className={styles.copiedIcon} />
                  ) : (
                    <CopyIcon size={14} />
                  )}
                </button>
                <span className="srOnly" aria-live="polite">
                  {copied ? "Reference copied" : ""}
                </span>
              </span>
            </div>
          </div>

          <div className={styles.heroCopy}>
            <h1 className={styles.title} id="order-title">
              Merci, {order.firstName}. Your bespoke formulation reserve has
              been confirmed.
            </h1>
            <p className={styles.lede}>
              A dispatch notice and notarised batch certificates have been
              transmitted to{" "}
              <a
                className={styles.email}
                href={`mailto:${order.email}`}
              >
                {order.email}
              </a>
              . Your freshly compounded formulations are now undergoing
              cold-chain seal verification at our Place Vendôme laboratory.
            </p>
          </div>

          <div className={styles.heroBadges}>
            <span>
              <BeakerIcon size={14} /> Cold-Chain Safeguarded (14°C – 18°C)
            </span>
            <span>
              <LeafIcon size={14} /> Zero-Emission Electric Courier
            </span>
            <span>
              <CheckIcon size={14} /> Certified Batch #088/1200
            </span>
          </div>
        </section>

        <section className={styles.live} aria-labelledby="tracking-title">
          <div className={styles.liveHead}>
            <div>
              <span className={styles.liveEyebrow}>
                Live Logistics Telemetry
              </span>
              <h2 className={styles.liveTitle} id="tracking-title">
                Status: Cold-Chain Preparation &amp; Botanical Sealing
              </h2>
            </div>
            <div className={styles.eta}>
              <TruckIcon size={20} />
              <div>
                <span>Estimated Arrival</span>
                <strong>{arrivalDay} • 14:00 – 16:00</strong>
              </div>
            </div>
          </div>

          <ol className={styles.timeline}>
            <li className={styles.stepDone}>
              <div className={styles.stepTop}>
                <span className={styles.stepDot}>
                  <CheckIcon size={11} />
                </span>
                <span className={styles.stepState}>Completed</span>
              </div>
              <span className={styles.stepTime}>Today • {nowTime} CET</span>
              <h3 className={styles.stepTitle}>Formulation Reserved</h3>
              <p className={styles.stepBody}>
                Laboratory allocation verified. Batch bottle #088/1200 checked
                for epigenetic active stabilisation.
              </p>
              <span className={styles.stepFoot}>
                Atelier Place Vendôme
                <CheckIcon size={13} />
              </span>
            </li>

            <li className={styles.stepActive}>
              <div className={styles.stepTop}>
                <span className={styles.stepDot}>
                  <SparkleIcon size={11} />
                </span>
                <span className={styles.stepState}>In Progress</span>
              </div>
              <span className={styles.stepTime}>Today • {sealTime} CET</span>
              <h3 className={styles.stepTitle}>Botanical Sealing</h3>
              <p className={styles.stepBody}>
                Sealed in UV-protective opal flacons. Wrapped in unbleached
                Normandy flax with a personalised wax seal.
              </p>
              <span className={styles.stepFoot}>
                Clean Room B-04
                <LockIcon size={13} />
              </span>
            </li>

            <li className={styles.stepNext}>
              <div className={styles.stepTop}>
                <span className={styles.stepDot}>3</span>
                <span className={styles.stepState}>Scheduled</span>
              </div>
              <span className={styles.stepTime}>Tomorrow • 09:30 CET</span>
              <h3 className={styles.stepTitle}>Climate-Fleet Dispatch</h3>
              <p className={styles.stepBody}>
                Transferred to the Maison electric courier vehicle. Constant
                thermal telemetry locked at 16.4°C.
              </p>
              <span className={styles.stepFoot}>
                Van #04 (100% EV)
                <LeafIcon size={13} />
              </span>
            </li>

            <li className={styles.stepNext}>
              <div className={styles.stepTop}>
                <span className={styles.stepDot}>4</span>
                <span className={styles.stepState}>Pending</span>
              </div>
              <span className={styles.stepTime}>
                {arrivalDay} • 14:00 – 16:00
              </span>
              <h3 className={styles.stepTitle}>Pavillon du Roi Delivery</h3>
              <p className={styles.stepBody}>
                White-glove handover to {fullName}. Private unboxing
                verification &amp; digital sign-off.
              </p>
              <span className={styles.stepFoot}>
                {order.city}, {order.postalCode}
                <MapPinIcon size={13} />
              </span>
            </li>
          </ol>

          <div className={styles.route}>
            <div className={styles.mapWrap}>
              <img
                src={asset("/images/order_confirmation_tracking_aurel_skincare-1.png")}
                alt="Map of Paris showing the delivery route from Place Vendôme to Place des Vosges."
                width={512}
                height={512}
                loading="lazy"
              />
              <span className={styles.mapPin}>
                <span aria-hidden="true" />
                Destination: {order.address || "Pavillon du Roi"}, {order.city}
              </span>
            </div>
            <div className={styles.routeSpecs}>
              <div className={styles.specs}>
                <div>
                  <span>Assigned Courier</span>
                  <strong>Jean-Baptiste V. • Maison Officer</strong>
                </div>
                <div>
                  <span>Chamber Temperature</span>
                  <strong className={styles.temp}>16.2°C (Optimal Stability)</strong>
                </div>
                <div>
                  <span>Vehicle Fleet</span>
                  <strong>Silence S04 Micro-Electric #Paris-88</strong>
                </div>
                <div>
                  <span>White-Glove Protocol</span>
                  <strong>Direct Handover • Clean Cotton Gloves</strong>
                </div>
              </div>
              <div className={styles.sms}>
                <span className={styles.smsIcon}>
                  <TruckIcon size={18} />
                </span>
                <div>
                  <span className={styles.smsTitle}>Courier Arrival Alerts</span>
                  <span className={styles.smsNumber}>{order.phone}</span>
                </div>
                <span className={styles.smsActive}>Active</span>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.columns} aria-label="Order dossier">
          <div className={styles.dossierColumn}>
            <div className={styles.card}>
              <div className={styles.cardHead}>
                <h2 className={styles.cardTitle}>
                  <MapPinIcon size={17} />
                  Client &amp; Destination Dossier
                </h2>
                <span className={styles.cardMeta}>
                  ID #{order.postalCode || "75004"}
                </span>
              </div>

              <div className={styles.dossierRows}>
                <div>
                  <span className={styles.rowLabel}>Recipient</span>
                  <strong className={styles.rowStrong}>{fullName}</strong>
                  <p>Maison Privilège Member</p>
                </div>
                <div>
                  <span className={styles.rowLabel}>Delivery Coordinates</span>
                  <p className={styles.rowStrong}>{order.address}</p>
                  {order.apartment ? <p>{order.apartment}</p> : null}
                  <p>
                    {order.postalCode} {order.city}, {order.country}
                  </p>
                  <p className={styles.rowMuted}>Tel: {order.phone}</p>
                </div>
                <div>
                  <span className={styles.rowLabel}>Packaging Presentation</span>
                  <p className={styles.rowStrong}>Bespoke Atelier Gift Box</p>
                  <p>
                    Normandy linen pouch, botanical wax seal, and personalised
                    calligraphed card for {order.firstName}.
                  </p>
                </div>
                <div>
                  <span className={styles.rowLabel}>Fulfillment Tier</span>
                  <p className={styles.rowStrong}>
                    <span className={styles.inlineDot} aria-hidden="true" />
                    {shippingLabel}
                  </p>
                  <p>Signature verification required upon transfer.</p>
                </div>
              </div>
            </div>

            <div className={styles.card}>
              <div className={styles.cardHead}>
                <h2 className={styles.cardTitle}>
                  <LockIcon size={17} />
                  Payment &amp; Cryptographic Security
                </h2>
                <ShieldIcon size={17} className={styles.headIcon} />
              </div>
              <div className={styles.paymentRow}>
                <span className={styles.visa}>VISA</span>
                <div>
                  <strong className={styles.paymentName}>
                    Visa ending in •••• {order.last4}
                  </strong>
                  <span className={styles.paymentMeta}>
                    3D Secure 2.0 Authenticated
                  </span>
                </div>
                <CheckIcon size={18} className={styles.checkIcon} />
              </div>
              <div className={styles.payLine}>
                <span>Billing Address:</span>
                <span>Identical to destination</span>
              </div>
              <div className={styles.payLine}>
                <span>Transaction Ref:</span>
                <span className={styles.mono}>{transaction}</span>
              </div>
            </div>

            <div className={styles.assurance}>
              <SparkleIcon size={22} />
              <div>
                <h2 className={styles.assuranceTitle}>
                  AUREL 30-Day Cellular Assurance
                </h2>
                <p>
                  Should your formulations not harmonise impeccably with your
                  skin biology, our Maison estheticians provide complimentary
                  routine adjustments or full molecular exchanges.
                </p>
              </div>
            </div>
          </div>

          <div className={styles.allocationColumn}>
            <div className={styles.card}>
              <div className={styles.allocationHead}>
                <div>
                  <span className={styles.allocationEyebrow}>
                    Allocated Inventory
                  </span>
                  <h2 className={styles.allocationTitle}>
                    Your Reserve Allocation
                  </h2>
                </div>
                <span className={styles.allocationMeta}>
                  {formulaCount} {formulaCount === 1 ? "Formula" : "Formulas"} + 2 Privilège Doses
                </span>
              </div>

              <ul className={styles.allocationList}>
                {order.items.map((item) => (
                  <li className={styles.allocationItem} key={item.key}>
                    <Link
                      className={styles.allocationImage}
                      href={`/products/${item.slug}`}
                    >
                      <img
                        src={item.image}
                        alt={item.alt}
                        width={96}
                        height={112}
                        loading="lazy"
                      />
                    </Link>
                    <div className={styles.allocationBody}>
                      <div className={styles.tags}>
                        <span>Batch 088/1200</span>
                        {item.note ? <span>{item.note}</span> : null}
                      </div>
                      <h3 className={styles.allocationName}>
                        <Link href={`/products/${item.slug}`}>{item.name}</Link>
                      </h3>
                      <p className={styles.allocationVolume}>
                        {item.volume} · Quantity {item.qty}
                      </p>
                      <span className={styles.allocationNote}>
                        {item.note?.toLowerCase().includes("auto-replenish")
                          ? `Next refill: ${parisDate(safeBase, 60, "long")}`
                          : "Single purchase • no replenishment scheduled"}
                      </span>
                    </div>
                    <div className={styles.allocationPrices}>
                      <span>{formatPrice(item.price * item.qty)}</span>
                      {item.listPrice ? (
                        <span className={styles.listPrice}>
                          {formatPrice(item.listPrice * item.qty)}
                        </span>
                      ) : (
                        <span className={styles.singlePurchase}>
                          Single Purchase
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              <div className={styles.gift}>
                <span className={styles.giftIcon}>
                  <GiftIcon size={20} />
                </span>
                <div>
                  <span className={styles.giftEyebrow}>
                    Maison Privilège Gift
                  </span>
                  <h3 className={styles.giftTitle}>
                    Bespoke Trial Duo (Complimentary)
                  </h3>
                  <p>
                    Lait Botanique Apaisant (15 ml glass vial)
                    <br />
                    Baume Regard Liftant (5 ml gold miniature)
                  </p>
                </div>
                <div className={styles.giftValue}>
                  <span>Offert</span>
                  <em>42.00 € value</em>
                </div>
              </div>

              <div className={styles.ledger}>
                <div>
                  <span>Formulation Reserve Subtotal</span>
                  <span>{formatPrice(order.subtotal)}</span>
                </div>
                {order.discount > 0 ? (
                  <div className={styles.ledgerSage}>
                    <span>Botanique Privilege &amp; Concierge Code</span>
                    <span>−{formatPrice(order.discount)}</span>
                  </div>
                ) : null}
                <div>
                  <span>{shippingLabel}</span>
                  <span className={styles.ledgerFree}>
                    {order.shipping === 0
                      ? "Gratuit"
                      : formatPrice(order.shipping)}
                  </span>
                </div>
                <div className={styles.ledgerSmall}>
                  <span>Estimated French TVA (20% included in total)</span>
                  <span>{formatPrice(order.tax)}</span>
                </div>
                <div className={styles.totalLine}>
                  <div>
                    <span>Total Settled</span>
                    <strong>{formatPrice(order.total)}</strong>
                  </div>
                  <div className={styles.paid}>
                    <span>
                      <CheckIcon size={14} /> Paid in Full (EUR)
                    </span>
                    <em>via Visa •••• {order.last4}</em>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.orderActions}>
              <Link className="btn btnPrimary" href="/">
                Return to the Maison
                <ArrowRightIcon size={15} />
              </Link>
              <Link className="btn btnSoft" href="/#bestsellers">
                Explore Seasonal Formulas
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.care} aria-labelledby="care-title">
          <div className={styles.careHead}>
            <span className="eyebrow">Maison Care Protocols</span>
            <h2 className={`${styles.careTitle} sectionTitle`} id="care-title">
              Preparing for Your Formulations
            </h2>
            <p>
              Cellular bio-actives operate with maximal efficacy when
              integrated via precise application cadence. Explore your digital
              protocol ahead of delivery.
            </p>
          </div>

          <div className={styles.careGrid}>
            <article className={styles.careCard}>
              <span className={styles.careIcon}>
                <BeakerIcon size={21} />
              </span>
              <h3>Digital Protocol Guide</h3>
              <p>
                Master the synergy between Élixir N°04 and Crème Régénératrice
                Suprême. Learn our 3-step upward lymphatic compression
                technique for enhanced penetration.
              </p>
              <Link
                className={styles.careLink}
                href="/products/elixir-botanique-n04#protocol"
              >
                View Application Protocol
                <ArrowRightIcon size={14} />
              </Link>
            </article>

            <article className={styles.careCard}>
              <span className={styles.careIconGold}>
                <VideoIcon size={21} />
              </span>
              <h3>Private Esthetician Video Session</h3>
              <p>
                As a Maison Privilège recipient, your order includes a private
                20-minute consultation with our Vendôme dermatologist to tailor
                your routine before unboxing.
              </p>
              <a
                className={styles.careLink}
                href="mailto:concierge@aurel-paris.com?subject=Private%2020-minute%20esthetician%20session"
              >
                Schedule 20-Min Video Call
                <VideoIcon size={14} />
              </a>
            </article>

            <article className={styles.careCard}>
              <span className={styles.careIconNeutral}>
                <SparkleIcon size={21} />
              </span>
              <h3>Auto-Replenish Reserve</h3>
              <p>
                {hasSubscription
                  ? `Your next 60-day botanical dispatch is slated for ${parisDate(safeBase, 60, "long")}. Adjust frequency, skip cycles, or alter delivery coordinates with the concierge.`
                  : "This reserve is a single acquisition. If you would like a 60-day botanical dispatch with a 15% privilege, our concierge can add it to your dossier."}
              </p>
              {hasSubscription ? (
                <a
                  className={styles.careLink}
                  href="mailto:concierge@aurel-paris.com?subject=Manage%20auto-replenishment"
                >
                  Manage Replenishment
                  <ArrowRightIcon size={14} />
                </a>
              ) : (
                <Link className={styles.careLink} href="/#rituals">
                  Explore the Ritual Programme
                  <ArrowRightIcon size={14} />
                </Link>
              )}
            </article>
          </div>
        </section>

        <section className={styles.concierge}>
          <div className={styles.conciergeLeft}>
            <span className={styles.conciergeIcon}>
              <TruckIcon size={22} />
            </span>
            <div>
              <h2>Maison Concierge Service</h2>
              <p>
                Require bespoke delivery arrangements or private courier gate
                instructions? Our Vendôme team is at your immediate service.
              </p>
            </div>
          </div>
          <div className={styles.conciergeActions}>
            <a
              className={styles.conciergeLink}
              href="https://wa.me/33142680012"
              target="_blank"
              rel="noreferrer noopener"
            >
              WhatsApp (+33 1 42 68 00 12)
            </a>
            <a
              className={styles.conciergeLink}
              href="mailto:concierge@aurel-paris.com"
            >
              Email Atelier
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
