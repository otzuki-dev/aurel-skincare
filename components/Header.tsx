"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, products, formatPrice } from "@/lib/data";
import { useCart } from "@/components/CartProvider";
import {
  BagIcon,
  CloseIcon,
  MenuIcon,
  SearchIcon,
  UserIcon,
} from "@/components/Icons";
import styles from "./Header.module.css";

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function Header() {
  const { count, hydrated, openBag } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const searchInput = useRef<HTMLInputElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    setSearchOpen(false);
    setMobileOpen(false);
    setQuery("");
  }, [pathname]);

  useEffect(() => {
    if (searchOpen) {
      searchInput.current?.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (searchOpen) {
        setSearchOpen(false);
      }
      if (mobileOpen) {
        setMobileOpen(false);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [searchOpen, mobileOpen]);

  const term = normalize(query.trim());
  const results = term
    ? products.filter((product) =>
        normalize(
          [
            product.name,
            product.subtitle,
            product.category,
            product.tagline,
          ].join(" "),
        ).includes(term),
      )
    : products;

  return (
    <header className={styles.header}>
      <div className={styles.announcement}>
        <p className={styles.announcementText}>
          <span className={styles.announceDesktop}>
            Complimentary shipping &amp; bespoke sample duo on all orders over
            90€ | Consult our Skin Specialists
          </span>
          <span className={styles.announceMobile}>
            Complimentary shipping over 90€ · Sample duo
          </span>
        </p>
      </div>

      <div className={`${styles.bar} shell`}>
        <button
          className={styles.menuButton}
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <CloseIcon /> : <MenuIcon />}
        </button>

        <nav className={styles.nav} aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.href}
              className={styles.navLink}
              href={item.href}
              onClick={() => setSearchOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          className={styles.wordmark}
          href="/"
          aria-label="AUREL, home"
          onClick={() => setSearchOpen(false)}
        >
          <span className={styles.wordmarkName}>AUREL</span>
          <span className={styles.wordmarkPlace}>Paris • Derma-Botanique</span>
        </Link>

        <div className={styles.actions}>
          <button
            className={styles.iconButton}
            type="button"
            aria-expanded={searchOpen}
            aria-controls="site-search"
            aria-label={searchOpen ? "Close search" : "Search formulations"}
            onClick={() => {
              setSearchOpen((open) => !open);
              setMobileOpen(false);
            }}
          >
            {searchOpen ? <CloseIcon size={19} /> : <SearchIcon size={19} />}
          </button>

          <Link
            className={styles.iconButton}
            href="/order/confirmed"
            aria-label="Client dossier and latest order"
            title="Client dossier"
          >
            <UserIcon size={19} />
          </Link>

          <button
            className={styles.bagButton}
            type="button"
            onClick={() => {
              setSearchOpen(false);
              setMobileOpen(false);
              openBag();
            }}
            aria-label={
              hydrated && count > 0
                ? `Open bag, ${count} ${count === 1 ? "item" : "items"}`
                : "Open bag"
            }
          >
            <BagIcon size={19} />
            <span className={styles.bagLabel}>Bag</span>
            {hydrated && count > 0 ? (
              <span className={styles.bagCount}>{count}</span>
            ) : null}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          className={styles.mobileNav}
          id="mobile-navigation"
          aria-label="Mobile primary"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              className={styles.mobileNavLink}
              href={item.href}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            className={styles.mobileNavLink}
            href="/checkout"
            onClick={() => setMobileOpen(false)}
          >
            Secure Checkout
          </Link>
        </nav>
      ) : null}

      {searchOpen ? (
        <>
          <button
            className={styles.searchScrim}
            type="button"
            aria-label="Close search"
            tabIndex={-1}
            onClick={() => setSearchOpen(false)}
          />
          <div className={styles.searchPanel} id="site-search">
            <div className={`${styles.searchInner} shell`} role="search">
              <label className="srOnly" htmlFor="formulation-search">
                Search formulations
              </label>
              <div className={styles.searchField}>
                <SearchIcon size={18} />
                <input
                  ref={searchInput}
                  id="formulation-search"
                  className={styles.searchInput}
                  type="search"
                  placeholder="Search the laboratory — serum, ceramides, eye balm…"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
                <button
                  className={styles.searchClose}
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                >
                  <CloseIcon size={18} />
                </button>
              </div>

              <p className={styles.searchMeta}>
                {term
                  ? `${results.length} formulation${results.length === 1 ? "" : "s"} found`
                  : "Four laboratory formulations"}
              </p>

              {results.length > 0 ? (
                <ul className={styles.results}>
                  {results.map((product) => (
                    <li key={product.slug}>
                      <Link
                        className={styles.result}
                        href={`/products/${product.slug}`}
                        onClick={() => {
                          setSearchOpen(false);
                          setQuery("");
                        }}
                      >
                        <img
                          className={styles.resultImage}
                          src={product.image}
                          alt=""
                          width={48}
                          height={60}
                        />
                        <span className={styles.resultText}>
                          <span className={styles.resultName}>
                            {product.name}
                          </span>
                          <span className={styles.resultMeta}>
                            {product.subtitle} · {product.volume}
                          </span>
                        </span>
                        <span className={styles.resultPrice}>
                          {formatPrice(product.price)}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className={styles.noResults}>
                  <p>
                    No formulation matches “{query.trim()}”. Our concierge can
                    compose a bespoke protocol.
                  </p>
                  <a
                    className="btn btnOutline btnSmall"
                    href="mailto:concierge@aurel-paris.com?subject=Bespoke%20formulation%20request"
                  >
                    Ask the Concierge
                  </a>
                </div>
              )}
            </div>
          </div>
        </>
      ) : null}
    </header>
  );
}
