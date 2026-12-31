import type { Metadata } from "next";
import { asset } from "@/lib/asset";
import Link from "next/link";
import {
  formatPrice,
  getProduct,
  hero,
  ingredients,
  pillars,
  pressQuotes,
  privileges,
  products,
  trialStats,
} from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";
import { RitualBuilder } from "@/components/RitualBuilder";
import { NewsletterForm } from "@/components/NewsletterForm";
import { AddToBagButton } from "@/components/AddToBagButton";
import {
  ArrowRightIcon,
  CheckIcon,
  FlaskIcon,
  LeafIcon,
  SparkleIcon,
  StarIcon,
} from "@/components/Icons";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: {
    absolute: "AUREL — Haute Derma-Botanique, Paris",
  },
  description:
    "Biomimetic flora, clinical perfection. Rare alpine botanicals and next-generation peptides formulated in France for targeted cellular regeneration.",
};

const pillarIcons = [FlaskIcon, LeafIcon, SparkleIcon];

export default function HomePage() {
  const flagship = getProduct("elixir-botanique-n04");
  if (!flagship) return null;
  const bestsellerOrder = [
    "creme-regeneratrice-supreme",
    "elixir-botanique-n04",
    "essence-florale-micro-exfoliante",
    "baume-regard-liftant",
  ];
  const bestsellers = [...products].sort(
    (a, b) => bestsellerOrder.indexOf(a.slug) - bestsellerOrder.indexOf(b.slug),
  );

  return (
    <>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={`${styles.heroGrid} shell`}>
          <div className={styles.heroCopy}>
            <div className={styles.heroBadges}>
              <span className={styles.heroBadge}>
                <span className={styles.pulse} aria-hidden="true" />
                {hero.eyebrow}
              </span>
              <span className={styles.conceptBadge}>
                Concept · Fictional demo data
              </span>
            </div>

            <div className={styles.heroTitleWrap}>
              <h1 className={styles.heroTitle} id="hero-title">
                {hero.title[0]}
                <br />
                <em className={styles.heroTitleAccent}>{hero.title[1]}</em>
              </h1>
              <p className={styles.heroBody}>{hero.body}</p>
            </div>

            <div className={styles.heroActions}>
              <Link className="btn btnPrimary" href="#bestsellers">
                Explore Collection
              </Link>
              <Link className="btn btnSoft" href="#rituals">
                <FlaskIcon size={16} />
                Skin Diagnostic
              </Link>
            </div>

            <ul className={styles.certifications}>
              {hero.certifications.map((certification, index) => (
                <li key={certification}>
                  {index === 0 ? (
                    <CheckIcon size={14} />
                  ) : (
                    <span className={styles.certDot} aria-hidden="true" />
                  )}
                  {certification}
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.flagship}>
            <article className={styles.flagshipCard}>
              <div className={styles.flagshipBadges}>
                <span className={styles.badgeSage}>Édition Limitée</span>
                <span className={styles.badgeLight}>98.4% Natural Origin</span>
              </div>
              <span className={styles.flagshipPrice}>
                {formatPrice(flagship.price)}
              </span>

              <Link
                className={styles.flagshipMedia}
                href={`/products/${flagship.slug}`}
                aria-label={`View ${flagship.name}`}
              >
                <img
                  src={asset("/images/lixir_botanique_n_04_product_detail_page_aurel-1.jpg")}
                  alt="AUREL Élixir Botanique N°04 frosted amber dropper bottle on rain-wet moss and slate, alpine ferns behind."
                  width={286}
                  height={512}
                  fetchPriority="high"
                />
              </Link>

              <div className={styles.flagshipMeta}>
                <div className={styles.flagshipMetaTop}>
                  <span className={styles.flagshipCategory}>
                    {flagship.category}
                  </span>
                  <span className={styles.flagshipRating}>
                    <StarIcon size={13} />
                    <strong>{flagship.rating.toFixed(2)}</strong>
                    <span>({flagship.reviewCount})</span>
                  </span>
                </div>
                <h3 className={styles.flagshipName}>
                  <Link href={`/products/${flagship.slug}`}>
                    {flagship.name}
                  </Link>
                </h3>
                <p className={styles.flagshipDescription}>
                  Cellular Repair Concentrate: 12% niacinamide with alpine
                  edelweiss and madecassoside.
                </p>
              </div>

              <div className={styles.flagshipBuy}>
                <div>
                  <span className={styles.volumeLabel}>Flacon Volume</span>
                  <span className={styles.volumeValue}>
                    {flagship.volume}
                  </span>
                </div>
                <AddToBagButton
                  product={flagship}
                  className="btn btnSage btnSmall"
                />
              </div>
            </article>
          </div>
        </div>
      </section>

      <section
        className={`${styles.pillars} ${styles.bandSurface}`}
        id="standards"
        aria-labelledby="standards-title"
      >
        <div className="shell">
          <header className={styles.centeredHead}>
            <span className="eyebrow">Our Philosophy</span>
            <h2 className="sectionTitle" id="standards-title">
              Three Standards of Scientific Purity
            </h2>
            <p className="sectionLead">
              Zero compromise between botanical safety and dermaceutical
              efficacy.
            </p>
          </header>

          <div className={styles.pillarGrid}>
            {pillars.map((pillar, index) => {
              const Icon = pillarIcons[index];
              return (
                <article className={styles.pillarCard} key={pillar.number}>
                  <div className={styles.pillarTop}>
                    <span className={styles.pillarNumber}>{pillar.number}</span>
                    <span className={styles.pillarIcon}>
                      <Icon size={20} />
                    </span>
                  </div>
                  <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                  <p className={styles.pillarBody}>{pillar.body}</p>
                  <span className={styles.pillarMarker}>
                    {pillar.marker}
                  </span>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        className={styles.bestsellers}
        id="bestsellers"
        aria-labelledby="bestsellers-title"
      >
        <div className={`${styles.sectionInner} shell`}>
          <header className={styles.splitHead}>
            <div>
              <span className="eyebrow">Exclusive Selection</span>
              <h2 className="sectionTitle" id="bestsellers-title">
                Laboratory Bestsellers
              </h2>
            </div>
            <p className={`${styles.splitLead} sectionLead`}>
              Iconic formulations with proven epigenetic efficacy, acclaimed
              by leading French dermatologists.
            </p>
          </header>

          <div className={styles.productGrid}>
            {bestsellers.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section
        className={`${styles.rituals} ${styles.bandSurface}`}
        id="rituals"
        aria-labelledby="rituals-title"
      >
        <div className={`${styles.sectionInner} shell`}>
          <header className={styles.centeredHead}>
            <span className="eyebrow">Bespoke Diagnostic</span>
            <h2 className="sectionTitle" id="rituals-title">
              Personalised Ritual Constructor
            </h2>
            <p className="sectionLead">
              Select your skin concern and primary formulation — our protocol
              curates a synergistic 2 to 3-step ritual with a 15% privilege.
            </p>
          </header>
          <RitualBuilder />
        </div>
      </section>

      <section
        className={styles.science}
        id="science"
        aria-labelledby="science-title"
      >
        <div className={`${styles.sectionInner} shell`}>
          <header className={styles.splitHead}>
            <div>
              <span className="eyebrow">The Science of Actives</span>
              <h2 className="sectionTitle" id="science-title">
                The Molecule Lab
              </h2>
            </div>
            <p className={`${styles.splitLead} sectionLead`}>
              Precise concentrations of active bio-compounds engineered for
              maximum biocompatibility.
            </p>
          </header>

          <div className={styles.ingredientGrid}>
            {ingredients.map((ingredient) => (
              <article className={styles.ingredientCard} key={ingredient.name}>
                <div className={styles.ingredientTop}>
                  <span className={styles.ingredientCategory}>
                    {ingredient.category}
                  </span>
                  <span className={styles.ingredientPill}>
                    {ingredient.concentration}
                  </span>
                </div>
                <h3 className={styles.ingredientName}>{ingredient.name}</h3>
                <p className={styles.ingredientBody}>
                  {ingredient.description}
                </p>
                <div className={styles.meter}>
                  <div className={styles.meterTrack}>
                    <span
                      className={styles.meterFill}
                      style={{ width: `${ingredient.percent}%` }}
                    />
                  </div>
                  <span className={styles.meterLabel}>
                    {ingredient.metric}
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className={styles.labBanner}>
            <img
              src={asset("/images/home_aurel_skincare_english-6.jpg")}
              alt="AUREL formulation atelier in Paris: a scientist in a linen apron decanting botanicals at a long stone laboratory bench."
              width={512}
              height={279}
              loading="lazy"
            />
            <div className={styles.labOverlay}>
              <span className={styles.labEyebrow}>
                Centres de Recherche Paris
              </span>
              <h3 className={styles.labTitle}>
                Epigenetic balance in every droplet
              </h3>
              <p className={styles.labBody}>
                Our scientists study the interaction of botanical polyphenols
                with human skin cells over 18 months prior to formula
                finalisation.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        className={`${styles.journal} ${styles.bandSurface}`}
        id="journal"
        aria-labelledby="journal-title"
      >
        <div className={`${styles.sectionInner} shell`}>
          <h2 className="srOnly" id="journal-title">
            Press, recognition and clinical results
          </h2>
          <div className={styles.pressGrid}>
            {pressQuotes.map((quote) => (
              <article className={styles.pressCard} key={quote.outlet}>
                <div className={styles.pressTop}>
                  <span className={styles.pressOutlet}>{quote.outlet}</span>
                  <span className={styles.pressPlace}>{quote.place}</span>
                </div>
                <blockquote className={styles.pressQuote}>
                  {quote.quote}
                </blockquote>
                <span className={styles.pressCredit}>{quote.credit}</span>
              </article>
            ))}
          </div>

          <div className={styles.trials}>
            <div className={styles.trialsHead}>
              <span className="eyebrow">Résultats In Vivo Cliniques</span>
              <h3 className={styles.trialsTitle}>
                Validated by Independent Dermatological Trials
              </h3>
            </div>
            <div className={styles.trialsGrid}>
              {trialStats.map((stat) => (
                <div className={styles.trial} key={stat.value}>
                  <span className={styles.trialValue}>{stat.value}</span>
                  <p className={styles.trialText}>{stat.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        className={styles.privileges}
        id="privileges"
        aria-labelledby="privileges-title"
      >
        <div className={`${styles.sectionInner} shell`}>
          <header className={styles.centeredHead}>
            <span className="eyebrow">The Art of Service</span>
            <h2 className="sectionTitle" id="privileges-title">
              Maison AUREL Privileges
            </h2>
            <p className="sectionLead">
              Every client journey is crafted according to the standards of
              Parisian personalised service.
            </p>
          </header>

          <div className={styles.privilegeGrid}>
            {privileges.map((privilege, index) => {
              const Icon = [FlaskIcon, SparkleIcon, LeafIcon][index];
              return (
                <article className={styles.privilegeCard} key={privilege.title}>
                  <span className={styles.privilegeIcon}>
                    <Icon size={24} />
                  </span>
                  <h3 className={styles.privilegeTitle}>{privilege.title}</h3>
                  <p className={styles.privilegeBody}>{privilege.body}</p>
                  {privilege.action ? (
                    <a
                      className={styles.privilegeLink}
                      href={privilege.action.href}
                      target={
                        privilege.action.href.startsWith("http")
                          ? "_blank"
                          : undefined
                      }
                      rel={
                        privilege.action.href.startsWith("http")
                          ? "noreferrer noopener"
                          : undefined
                      }
                    >
                      {privilege.action.label}
                      <ArrowRightIcon size={14} />
                    </a>
                  ) : (
                    <span className={styles.privilegeNote}>
                      {privilege.footnote}
                    </span>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.gazette} aria-labelledby="gazette-title">
        <div className={`${styles.gazetteGrid} shell`}>
          <div className={styles.gazetteCopy}>
            <span className={styles.gazetteEyebrow}>AUREL Gazette</span>
            <h2 className={styles.gazetteTitle} id="gazette-title">
              Letters from the laboratory
            </h2>
            <p className={styles.gazetteBody}>
              Receive early access to seasonal harvests, private reserve
              allocations and clinical trial announcements.
            </p>
          </div>
          <div className={styles.gazetteForm}>
            <NewsletterForm inverted />
          </div>
        </div>
      </section>
    </>
  );
}
