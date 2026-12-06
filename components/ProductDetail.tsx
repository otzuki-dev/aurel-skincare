"use client";

import { asset } from "@/lib/asset";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  formatPrice,
  products,
  type Product,
} from "@/lib/data";
import { useCart } from "@/components/CartProvider";
import {
  CheckIcon,
  ChevronDownIcon,
  FlaskIcon,
  LeafIcon,
  LockIcon,
  MinusIcon,
  PlusIcon,
  ShieldIcon,
  StarIcon,
  TruckIcon,
  VideoIcon,
} from "@/components/Icons";
import styles from "./ProductDetail.module.css";

const RITUAL_ORDER: Record<string, string[]> = {
  "elixir-botanique-n04": [
    "essence-florale-micro-exfoliante",
    "elixir-botanique-n04",
    "creme-regeneratrice-supreme",
  ],
  "creme-regeneratrice-supreme": [
    "elixir-botanique-n04",
    "creme-regeneratrice-supreme",
    "baume-regard-liftant",
  ],
  "essence-florale-micro-exfoliante": [
    "essence-florale-micro-exfoliante",
    "elixir-botanique-n04",
    "baume-regard-liftant",
  ],
  "baume-regard-liftant": [
    "essence-florale-micro-exfoliante",
    "baume-regard-liftant",
    "creme-regeneratrice-supreme",
  ],
};

function Stars({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <span className={styles.stars} aria-hidden="true">
      {Array.from({ length: 5 }).map((_, index) => (
        <StarIcon
          key={index}
          size={size}
          className={index < Math.round(rating) ? styles.starOn : styles.starOff}
        />
      ))}
    </span>
  );
}

export function ProductDetail({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [imageIndex, setImageIndex] = useState(0);
  const [sizeId, setSizeId] = useState(product.sizes[0].id);
  const [subscription, setSubscription] = useState(false);
  const [qty, setQty] = useState(1);
  const [giftWrap, setGiftWrap] = useState(false);
  const [openDossier, setOpenDossier] = useState<string | null>(null);
  const [openActive, setOpenActive] = useState<string | null>(null);
  const [reviewFilter, setReviewFilter] = useState("All");

  const image = product.gallery[imageIndex] ?? product.gallery[0];
  const size = product.sizes.find((entry) => entry.id === sizeId) ?? product.sizes[0];
  const unitPrice = subscription ? Math.round(size.price * 0.85 * 100) / 100 : size.price;
  const total = Math.round(unitPrice * qty * 100) / 100;

  const relatedSlugs = RITUAL_ORDER[product.slug] ?? [];
  const ritualProducts = relatedSlugs
    .map((slug) => products.find((entry) => entry.slug === slug))
    .filter((entry): entry is Product => Boolean(entry));
  const complements = ritualProducts.filter((entry) => entry.slug !== product.slug);
  const bundlePrice = Math.round(
    complements.reduce((sum, entry) => sum + entry.price, 0) * 0.85 * 100,
  ) / 100;

  const reviewTags = useMemo(
    () => ["All", ...Array.from(new Set(product.reviews.map((review) => review.tag)))],
    [product.reviews],
  );
  const visibleReviews =
    reviewFilter === "All"
      ? product.reviews
      : product.reviews.filter((review) => review.tag === reviewFilter);

  function addToBag() {
    const notes = [
      subscription ? "Auto-Replenish 60 Days (-15%)" : "",
      giftWrap ? "Calligraphy gift wrapping" : "",
    ].filter(Boolean);
    addItem(
      {
        productId: product.slug,
        slug: product.slug,
        name: product.name,
        volume: size.volume,
        price: unitPrice,
        listPrice: subscription ? size.price : undefined,
        image: product.image,
        alt: product.imageAlt,
        note: notes.length ? notes.join(" · ") : undefined,
      },
      qty,
    );
  }

  function addBundle() {
    const prices = complements.map(
      (entry) => Math.round(entry.price * 0.85 * 100) / 100,
    );
    const difference =
      Math.round(
        (bundlePrice - prices.reduce((sum, price) => sum + price, 0)) * 100,
      ) / 100;
    prices[prices.length - 1] =
      Math.round((prices[prices.length - 1] + difference) * 100) / 100;
    complements.forEach((entry, index) => {
      addItem({
        productId: entry.slug,
        slug: entry.slug,
        name: entry.name,
        volume: entry.volume,
        price: prices[index],
        listPrice: entry.price,
        image: entry.image,
        alt: entry.imageAlt,
        note: "Cellular ritual privilege −15%",
      });
    });
  }

  const dossiers = [
    {
      id: "philosophy",
      title: "Formula Philosophy & Epigenetics",
      body: (
        <>
          <p>
            {product.name} was developed in the AUREL atelier to address the
            compound stressors of urban pollution, blue light and rapid
            humidity shifts. The formula works at the level of epigenetic
            signalling, training the skin to repair itself rather than
            overlaying a temporary finish.
          </p>
          <p>{product.extraction}</p>
          <p className={styles.dossierMeta}>
            {product.benefits.join(" • ")} • pH 5.2 physiological balance
          </p>
        </>
      ),
    },
    {
      id: "inci",
      title: "Complete INCI Scientific Disclosure",
      body: (
        <>
          <p className={styles.inci}>
            AQUA / WATER / EAU, GLYCERIN, {product.actives
              .map((active) => active.inci.toUpperCase())
              .join(", ")}, PENTYLENE GLYCOL, SODIUM HYALURONATE, ECTOIN,
            ALLANTOIN, GLYCOSPHINGOLIPIDS, BIOSACCHARIDE GUM-1, CAPRYLYL
            GLYCOL, XANTHAN GUM, CITRIC ACID, SODIUM BENZOATE, POTASSIUM
            SORBATE.
          </p>
          <p className={styles.dossierMeta}>
            Full declaration according to EU Regulation 1223/2009. Batch
            traceability available on request.
          </p>
        </>
      ),
    },
    {
      id: "refill",
      title: "Refill Protocol & Circularity",
      body: (
        <>
          <p>
            Retain your heavyweight glass flacon indefinitely. When
            replenishment is needed, twist the internal chamber
            counter-clockwise to eject, then seat the new cartridge until it
            clicks. The outer vessel is designed for a lifetime of refills.
          </p>
          <p className={styles.dossierMeta}>
            0% non-recycled plastic • Opal glass protects photo-sensitive
            actives • Return your empty cartridge with the prepaid envelope
            included in every order.
          </p>
        </>
      ),
    },
  ];

  return (
    <>
      <div className={styles.archiveBar}>
        <div className={`${styles.archiveInner} shell`}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/#bestsellers">Collections</Link>
            <span aria-hidden="true">/</span>
            <span className={styles.breadcrumbCurrent}>{product.name}</span>
          </nav>
          <div className={styles.archiveMeta}>
            <span>
              <span className={styles.liveDot} aria-hidden="true" />
              Lab Fresh Harvest
            </span>
            <span aria-hidden="true">•</span>
            <span>Cuvée Printemps 2024</span>
          </div>
        </div>
      </div>

      <section className={styles.showcase} aria-labelledby="product-title">
        <div className={`${styles.showcaseGrid} shell`}>
          <div className={styles.gallery}>
            <figure className={styles.mainMedia}>
              <img
                key={image.src}
                src={image.src}
                alt={image.alt}
                width={512}
                height={640}
                fetchPriority="high"
              />
              <div className={styles.floatingBadges}>
                <span>Limited Edition • 1,200 Flacons</span>
                <span className={styles.badgeSolid}>
                  Ecocert Cosmos Organic
                </span>
              </div>
              {product.award ? (
                <span className={styles.award}>
                  <StarIcon size={13} />
                  {product.award}
                </span>
              ) : null}
            </figure>

            <div
              className={styles.thumbnails}
              role="group"
              aria-label="Product gallery"
            >
              {product.gallery.map((entry, index) => (
                <button
                  key={entry.src}
                  className={`${styles.thumb} ${
                    index === imageIndex ? styles.thumbActive : ""
                  }`}
                  type="button"
                  aria-label={`View image ${index + 1}: ${entry.label}`}
                  aria-pressed={index === imageIndex}
                  onClick={() => setImageIndex(index)}
                >
                  <img src={entry.src} alt="" width={120} height={120} />
                  <span>{entry.label}</span>
                </button>
              ))}
            </div>

            <div className={styles.extractionNote}>
              <LeafIcon size={20} />
              <div>
                <h2 className={styles.extractionTitle}>
                  Alpine Bio-Cold Press Extraction
                </h2>
                <p>{product.extraction}</p>
              </div>
            </div>
          </div>

          <div className={styles.buyWrap}>
            <div className={styles.buy}>
              <div className={styles.titleBlock}>
                <div className={styles.titleMeta}>
                  <span className={styles.category}>{product.category}</span>
                  <span className={styles.batch}>{product.batch}</span>
                </div>
                <h1 className={styles.productTitle} id="product-title">
                  {product.name}
                </h1>
                <p className={styles.subtitle}>{product.subtitle}</p>
              </div>

              <div className={styles.ratingRow}>
                <Stars rating={product.rating} size={16} />
                <span className={styles.ratingValue}>
                  {product.rating.toFixed(2)}
                </span>
                <span aria-hidden="true">•</span>
                <a className={styles.reviewLink} href="#reviews">
                  {product.reviewCount} Clinical Reviews
                </a>
                <span aria-hidden="true">•</span>
                <span className={styles.derm}>98% Derm Approved</span>
              </div>

              <div className={styles.priceRow}>
                <span className={styles.price}>{formatPrice(total)}</span>
                <span className={styles.priceNote}>
                  {qty > 1
                    ? `${formatPrice(unitPrice)} per flacon · taxes included`
                    : "Taxes included • Complimentary white-glove shipping"}
                </span>
              </div>

              <p className={styles.description}>{product.description}</p>

              <div className={styles.sizes}>
                <div className={styles.sizesHead}>
                  <span>Select Presentation</span>
                  <span className={styles.sizesNote}>Recyclable Opal Glass</span>
                </div>
                <div
                  className={styles.sizeList}
                  role="group"
                  aria-label="Select presentation"
                >
                  {product.sizes.map((entry) => {
                    const selectedSize = entry.id === sizeId;
                    return (
                      <button
                        key={entry.id}
                        className={`${styles.size} ${
                          selectedSize ? styles.sizeActive : ""
                        }`}
                        type="button"
                        aria-pressed={selectedSize}
                        onClick={() => setSizeId(entry.id)}
                      >
                        <span
                          className={styles.sizeDot}
                          aria-hidden="true"
                        />
                        <span className={styles.sizeText}>
                          <span className={styles.sizeVolumeRow}>
                            <span className={styles.sizeVolume}>
                              {entry.volume}
                            </span>
                            {entry.badge ? (
                              <span
                                className={`${styles.sizeBadge} ${
                                  entry.badge === "Eco-Conscious"
                                    ? styles.sizeBadgeSage
                                    : ""
                                }`}
                              >
                                {entry.badge}
                              </span>
                            ) : null}
                          </span>
                          <span className={styles.sizeNote}>{entry.note}</span>
                        </span>
                        <span className={styles.sizePrice}>
                          {formatPrice(entry.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <fieldset className={styles.purchaseMode}>
                <legend className="srOnly">Purchase frequency</legend>
                <label className={styles.modeOption}>
                  <input
                    type="radio"
                    name={`purchase-${product.slug}`}
                    checked={!subscription}
                    onChange={() => setSubscription(false)}
                  />
                  <span className={styles.modeText}>
                    <span className={styles.modeTitle}>
                      One-Time Acquisition
                    </span>
                    <span className={styles.modeNote}>
                      A single flacon, dispatched within 24 hours.
                    </span>
                  </span>
                  <span className={styles.modePrice}>
                    {formatPrice(size.price)}
                  </span>
                </label>
                <span className={styles.modeDivider} aria-hidden="true" />
                <label className={styles.modeOption}>
                  <input
                    type="radio"
                    name={`purchase-${product.slug}`}
                    checked={subscription}
                    onChange={() => setSubscription(true)}
                  />
                  <span className={styles.modeText}>
                    <span className={styles.modeTitle}>
                      Maison Botanical Subscription
                      <span className={styles.saveTag}>Save 15%</span>
                    </span>
                    <span className={styles.modeNote}>
                      Delivered every 60 days. Cancel or pause anytime.
                      Includes 2 seasonal laboratory miniatures.
                    </span>
                  </span>
                  <span className={styles.modePriceSage}>
                    {formatPrice(Math.round(size.price * 0.85 * 100) / 100)}
                  </span>
                </label>
              </fieldset>

              <div className={styles.buyRow}>
                <div className={styles.stepper}>
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQty((value) => Math.max(1, value - 1))}
                  >
                    <MinusIcon size={15} />
                  </button>
                  <span aria-live="polite">{qty}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQty((value) => value + 1)}
                  >
                    <PlusIcon size={15} />
                  </button>
                </div>
                <button
                  className={styles.addButton}
                  type="button"
                  onClick={addToBag}
                  aria-label={`Add ${qty} × ${product.name}, ${size.volume}, to bag — ${formatPrice(total)}`}
                >
                  Add to Bag — {formatPrice(total)}
                </button>
              </div>

              <div className={styles.addons}>
                <label className={styles.checkLabel}>
                  <input
                    type="checkbox"
                    checked={giftWrap}
                    onChange={(event) => setGiftWrap(event.target.checked)}
                  />
                  <span className={styles.fakeCheck} aria-hidden="true">
                    {giftWrap ? <CheckIcon size={11} /> : null}
                  </span>
                  Complimentary Calligraphy Gift Wrapping
                </label>
                <a
                  className={styles.consult}
                  href="mailto:concierge@aurel-paris.com?subject=Skin%20consultation%20request"
                >
                  <VideoIcon size={15} />
                  Book Skin Consultation
                </a>
              </div>

              <div className={styles.trustRow}>
                <div>
                  <TruckIcon size={18} />
                  <span className={styles.trustTitle}>Carbon Neutral</span>
                  <span className={styles.trustNote}>Free Express Dispatch</span>
                </div>
                <div>
                  <FlaskIcon size={18} />
                  <span className={styles.trustTitle}>2 Phial Samples</span>
                  <span className={styles.trustNote}>With Every Flacon</span>
                </div>
                <div>
                  <ShieldIcon size={18} />
                  <span className={styles.trustTitle}>30-Day Guarantee</span>
                  <span className={styles.trustNote}>Full Cellular Tolerance</span>
                </div>
              </div>

              <div className={styles.dossiers}>
                {dossiers.map((dossier) => {
                  const open = openDossier === dossier.id;
                  return (
                    <div className={styles.dossier} key={dossier.id}>
                      <button
                        className={styles.dossierButton}
                        type="button"
                        aria-expanded={open}
                        aria-controls={`${product.slug}-${dossier.id}`}
                        onClick={() =>
                          setOpenDossier(open ? null : dossier.id)
                        }
                      >
                        {dossier.title}
                        <ChevronDownIcon
                          size={18}
                          className={open ? styles.chevronOpen : undefined}
                        />
                      </button>
                      <div
                        className={styles.dossierPanel}
                        id={`${product.slug}-${dossier.id}`}
                        hidden={!open}
                      >
                        {dossier.body}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.clinical} aria-labelledby="clinical-title">
        <div className={`${styles.narrow} shell`}>
          <header className={styles.sectionHeadRow}>
            <div>
              <span className="eyebrow">Empirical Dermatological Evidence</span>
              <h2 className={`${styles.sectionHeading} sectionTitle`} id="clinical-title">
                In-Vivo Clinical Trial Results
              </h2>
            </div>
            <p className={styles.sectionNote}>{product.clinicalNote}</p>
          </header>

          <div className={styles.statGrid}>
            {product.stats.map((stat) => (
              <article className={styles.statCard} key={stat.label}>
                <div className={styles.statTop}>
                  <span className={styles.statValue}>{stat.value}</span>
                  <span className={styles.statNote}>
                    {stat.note.split(" • ")[0]}
                  </span>
                </div>
                <div className={styles.statBar}>
                  <span style={{ width: `${stat.width}%` }} />
                </div>
                <h3 className={styles.statLabel}>{stat.label}</h3>
                <p className={styles.statCaption}>{stat.caption}</p>
                <span className={styles.statMethod}>{stat.note}</span>
              </article>
            ))}
          </div>

          <div className={styles.protocolRef}>
            <span>Protocol Ref: LAB-FR-2024-C04</span>
            <span>Independent Bio-Trial Laboratory: Lyon, France</span>
            <span>Standard ISO 9001:2015 Compliant</span>
          </div>
        </div>
      </section>

      <section className={styles.matrix} aria-labelledby="matrix-title">
        <div className={`${styles.narrow} shell`}>
          <header className={styles.matrixHead}>
            <div>
              <span className="eyebrow">The Chemistry of Botanicals</span>
              <h2 className={`${styles.sectionHeading} sectionTitle`} id="matrix-title">
                Cellular Bio-Active Matrix
              </h2>
              <p className={styles.matrixLead}>
                Engineered through epigenetic botanical synthesis where plant
                survival molecules directly harmonize with human dermal
                receptors.
              </p>
            </div>
          </header>

          <div className={styles.activeGrid}>
            {product.actives.map((active, index) => {
              const id = `${product.slug}-active-${index}`;
              const open = openActive === id;
              return (
                <article className={styles.activeCard} key={active.name}>
                  <div className={styles.activeTop}>
                    <span className={styles.activeTag}>{active.tag}</span>
                    <span className={styles.vector}>{active.vector}</span>
                  </div>
                  <h3 className={styles.activeName}>{active.name}</h3>
                  <p className={styles.activeInci}>{active.inci}</p>
                  <p className={styles.activeBody}>{active.description}</p>
                  <button
                    className={styles.activeToggle}
                    type="button"
                    aria-expanded={open}
                    aria-controls={id}
                    onClick={() => setOpenActive(open ? null : id)}
                  >
                    {open ? "Close scientific dossier" : "Open scientific dossier"}
                    <ChevronDownIcon
                      size={15}
                      className={open ? styles.chevronOpen : undefined}
                    />
                  </button>
                  <div className={styles.activePanel} id={id} hidden={!open}>
                    <p>{active.detail}</p>
                    <div className={styles.activeBenefits}>
                      {active.benefits.map((benefit) => (
                        <span key={benefit}>
                          <CheckIcon size={13} />
                          {benefit}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.protocol} id="protocol" aria-labelledby="protocol-title">
        <div className={`${styles.narrow} shell`}>
          <header className={styles.centeredHead}>
            <span className="eyebrow">The Method</span>
            <h2 className={`${styles.sectionHeading} sectionTitle`} id="protocol-title">
              Dermatological Application Protocol
            </h2>
            <p className={styles.centeredNote}>
              Perform morning and evening on freshly cleansed skin before
              applying lipid emulsions.
            </p>
          </header>

          <div className={styles.protocolGrid}>
            {product.protocol.map((step, index) => (
              <article className={styles.protocolCard} key={step.title}>
                <span className={styles.protocolGhost} aria-hidden="true">
                  0{index + 1}
                </span>
                <span className={styles.protocolNumber}>0{index + 1}</span>
                <h3 className={styles.protocolTitle}>{step.title}</h3>
                <p className={styles.protocolBody}>{step.body}</p>
                <span className={styles.protocolNote}>{step.note}</span>
              </article>
            ))}
          </div>

          <div className={styles.esthetician}>
            <img
              src={asset("/images/lixir_botanique_n_04_product_detail_page_aurel-6.jpg")}
              alt="Sophie Laurent, head esthetician at Maison AUREL Place Vendôme, in a white atelier coat."
              width={286}
              height={512}
              loading="lazy"
            />
            <div>
              <div className={styles.estheticianMeta}>
                <span>Esthetician Secret</span>
                <span className={styles.estheticianName}>
                  Sophie Laurent, Maison Place Vendôme Paris
                </span>
              </div>
              <blockquote className={styles.estheticianQuote}>
                “Never apply cellular elixirs to fully desiccated skin. Mist
                your countenance first with our botanical hydrosol; the
                increased stratum corneum permeability boosts madecassoside
                bio-penetration by 34%.”
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.upsell} aria-labelledby="upsell-title">
        <div className={`${styles.narrow} shell`}>
          <header className={styles.upsellHead}>
            <div>
              <span className="eyebrow">Synergistic Formulations</span>
              <h2 className={`${styles.sectionHeading} sectionTitle`} id="upsell-title">
                Complete the Cellular Ritual
              </h2>
            </div>
            <div className={styles.upsellMeta}>
              <span>2-Step Complement</span>
              <span className={styles.upsellPrice}>{formatPrice(bundlePrice)}</span>
            </div>
          </header>

          <div className={styles.ritualGrid}>
            {ritualProducts.map((entry) => {
              const current = entry.slug === product.slug;
              return (
                <article
                  className={`${styles.ritualCard} ${
                    current ? styles.ritualCurrent : ""
                  }`}
                  key={entry.slug}
                >
                  {current ? (
                    <span className={styles.currentTag}>Current Flacon</span>
                  ) : null}
                  <Link
                    className={styles.ritualMedia}
                    href={`/products/${entry.slug}`}
                  >
                    <img
                      src={entry.image}
                      alt={entry.imageAlt}
                      width={512}
                      height={279}
                      loading="lazy"
                    />
                    <span>{entry.category}</span>
                  </Link>
                  <div className={styles.ritualText}>
                    <span className={styles.ritualVolume}>{entry.volume}</span>
                    <h3 className={styles.ritualName}>
                      <Link href={`/products/${entry.slug}`}>{entry.name}</Link>
                    </h3>
                    <p className={styles.ritualDesc}>{entry.subtitle}</p>
                  </div>
                  <div className={styles.ritualFoot}>
                    <span className={styles.ritualPrice}>
                      {formatPrice(entry.price)}
                    </span>
                    {current ? (
                      <span className={styles.included}>Included</span>
                    ) : (
                      <AddSmall product={entry} />
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {complements.length > 0 ? (
            <div className={styles.bundleBar}>
              <div>
                <h3 className={styles.bundleTitle}>
                  Acquire the complete haute cellular ritual
                </h3>
                <p className={styles.bundleNote}>
                  The two complementary formulations at a 15% protocol
                  privilege, with a linen presentation case and worldwide
                  express delivery.
                </p>
              </div>
              <button
                className="btn btnSage"
                type="button"
                onClick={addBundle}
              >
                Add Complement — {formatPrice(bundlePrice)}
              </button>
            </div>
          ) : null}
        </div>
      </section>

      <section className={styles.reviews} id="reviews" aria-labelledby="reviews-title">
        <div className={`${styles.narrow} shell`}>
          <div className={styles.reviewsHead}>
            <div>
              <span className="eyebrow">Verified Evidence &amp; Testimonials</span>
              <h2 className={`${styles.sectionHeading} sectionTitle`} id="reviews-title">
                Clinical Impressions
              </h2>
            </div>
            <div className={styles.ratingSummary}>
              <div className={styles.summaryScore}>
                <span>{product.rating.toFixed(2)}</span>
                <span>Out of 5.0</span>
              </div>
              <span className={styles.summaryDivider} aria-hidden="true" />
              <div>
                <Stars rating={product.rating} size={16} />
                <p>
                  Based on {product.reviewCount} verified laboratory patrons
                </p>
              </div>
            </div>
          </div>

          <div className={styles.filters}>
            <span className={styles.filterLabel}>Filter experiences:</span>
            {reviewTags.map((tag) => (
              <button
                key={tag}
                className={`${styles.filter} ${
                  reviewFilter === tag ? styles.filterActive : ""
                }`}
                type="button"
                aria-pressed={reviewFilter === tag}
                onClick={() => setReviewFilter(tag)}
              >
                {tag}
                {tag === "All" ? ` (${product.reviews.length})` : ""}
              </button>
            ))}
          </div>

          <div className={styles.reviewGrid}>
            {visibleReviews.map((review) => (
              <article className={styles.reviewCard} key={review.id}>
                <div className={styles.reviewTop}>
                  <Stars rating={review.rating} size={14} />
                  <span className={styles.verified}>Verified Patron</span>
                </div>
                <h3 className={styles.reviewTitle}>“{review.title}”</h3>
                <p className={styles.reviewBody}>{review.body}</p>
                <div className={styles.reviewFoot}>
                  <div>
                    <span className={styles.reviewer}>{review.name}</span>
                    <span className={styles.reviewerMeta}>{review.meta}</span>
                  </div>
                  <span className={styles.reviewDate}>{review.date}</span>
                </div>
              </article>
            ))}
          </div>

          <div className={styles.reviewActions}>
            <a
              className="btn btnOutline"
              href={`mailto:concierge@aurel-paris.com?subject=Clinical%20experience%20review%20—%20${encodeURIComponent(product.name)}`}
            >
              Submit a Clinical Experience Review
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

function AddSmall({ product }: { product: Product }) {
  const { addItem } = useCart();
  return (
    <button
      className={styles.smallAdd}
      type="button"
      aria-label={`Add ${product.name} to bag`}
      onClick={() =>
        addItem({
          productId: product.slug,
          slug: product.slug,
          name: product.name,
          volume: product.volume,
          price: product.sizes[0].price,
          image: product.image,
          alt: product.imageAlt,
        })
      }
    >
      <PlusIcon size={13} />
      Add to Bag
    </button>
  );
}
