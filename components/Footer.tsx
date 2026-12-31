import Link from "next/link";
import { footerColumns } from "@/lib/data";
import { LeafIcon, MapPinIcon } from "@/components/Icons";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="shell">
        <div className={styles.grid}>
          <div className={styles.brand}>
            <Link className={styles.wordmark} href="/" aria-label="AUREL, home">
              AUREL
            </Link>
            <p className={styles.blurb}>
              Cellular biology and French botanical heritage. Formulating pure
              clinical skincare with scientifically proven epigenetic
              longevity.
            </p>
            <div className={styles.contact}>
              <MapPinIcon size={15} />
              <span>Maison AUREL, Place Vendôme, Paris</span>
            </div>
            <a className={styles.contact} href="mailto:concierge@aurel-paris.com">
              concierge@aurel-paris.com
            </a>
          </div>

          {footerColumns.map((column) => (
            <nav
              className={styles.column}
              key={column.title}
              aria-label={column.title}
            >
              <h2 className={styles.columnTitle}>{column.title}</h2>
              <ul className={styles.links}>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link className={styles.link} href={link.href}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className={styles.bottom}>
          <div className={styles.certifications}>
            <span className={styles.conceptBadge}>
              Concept · Fictional demo data
            </span>
            <span>
              <LeafIcon size={13} /> Ecocert Certified
            </span>
            <span>Cruelty Free International</span>
            <span>Dermatologically Validated</span>
          </div>
          <p className={styles.copyright}>
            © 2024 AUREL Laboratoires Paris. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
