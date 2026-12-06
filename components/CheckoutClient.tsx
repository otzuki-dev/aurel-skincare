"use client";

import { asset } from "@/lib/asset";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState, type FormEvent } from "react";
import {
  countries,
  formatPrice,
  FREE_SHIPPING_THRESHOLD,
  PROMO_CODE,
  PROMO_RATE,
  shippingMethods,
  STANDARD_SHIPPING_FEE,
  type Order,
  type ShippingMethodId,
} from "@/lib/data";
import { useCart } from "@/components/CartProvider";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  CloseIcon,
  FlaskIcon,
  GiftIcon,
  LeafIcon,
  LockIcon,
  MinusIcon,
  PlusIcon,
  ShieldIcon,
  StarIcon,
  TruckIcon,
} from "@/components/Icons";
import styles from "./Checkout.module.css";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
const ORDER_KEY = "aurel:order";

type Errors = Record<string, string>;

type TextFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  inputMode?: "text" | "email" | "tel" | "numeric";
  maxLength?: number;
  hint?: string;
};

function TextField({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  placeholder,
  autoComplete,
  inputMode,
  maxLength,
  hint,
}: TextFieldProps) {
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        className={`${styles.input} ${error ? styles.inputError : ""}`}
        type={type}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        maxLength={maxLength}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        onChange={(event) => onChange(event.target.value)}
      />
      {error ? (
        <p className={styles.error} id={`${id}-error`} role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className={styles.hint} id={`${id}-hint`}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

function luhnValid(value: string): boolean {
  const digits = digitsOnly(value);
  if (digits.length < 13 || digits.length > 19) return false;
  let sum = 0;
  let double = false;
  for (let index = digits.length - 1; index >= 0; index -= 1) {
    let digit = Number(digits[index]);
    if (double) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    double = !double;
  }
  return sum % 10 === 0;
}

function formatCard(value: string): string {
  const digits = digitsOnly(value).slice(0, 19);
  return digits.replace(/(.{4})/g, "$1 ").trim();
}

function formatExpiry(value: string): string {
  const digits = digitsOnly(value).slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

function postalValid(value: string, country: string): boolean {
  if (country.startsWith("France")) return /^\d{5}$/.test(value.trim());
  return /^[A-Za-z0-9][A-Za-z0-9 -]{2,9}$/.test(value.trim());
}

export function CheckoutClient() {
  const router = useRouter();
  const {
    lines,
    subtotal,
    count,
    hydrated,
    setQty,
    removeLine,
    clearCart,
  } = useCart();

  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<Errors>({});
  const [submitError, setSubmitError] = useState("");

  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [address, setAddress] = useState("");
  const [apartment, setApartment] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState(countries[0]);
  const [phone, setPhone] = useState("");
  const [newsletter, setNewsletter] = useState(true);

  const [shippingMethod, setShippingMethod] =
    useState<ShippingMethodId>("white-glove");

  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [giftWrap, setGiftWrap] = useState(true);

  const [promoInput, setPromoInput] = useState("");
  const [promo, setPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState("");

  const discount = promo ? Math.round(subtotal * PROMO_RATE * 100) / 100 : 0;
  const goods = subtotal - discount;
  const standardShipping =
    subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  const shipping =
    shippingMethod === "express" ? 15 : standardShipping;
  const tax = Math.round(((goods + shipping) * 0.2) / 1.2 * 100) / 100;
  const total = Math.round((goods + shipping) * 100) / 100;

  const itemCountLabel = useMemo(
    () => `${count} ${count === 1 ? "Flacon" : "Flacons"} + 2 Privilège`,
    [count],
  );

  function validateIdentity(): Errors {
    const next: Errors = {};
    if (!EMAIL_PATTERN.test(email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (firstName.trim().length < 2) {
      next.firstName = "Enter your first name.";
    }
    if (lastName.trim().length < 2) {
      next.lastName = "Enter your last name.";
    }
    if (address.trim().length < 5) {
      next.address = "Enter your street address and residence number.";
    }
    if (!postalValid(postalCode, country)) {
      next.postalCode = country.startsWith("France")
        ? "France requires a 5-digit postal code."
        : "Enter a valid postal code.";
    }
    if (city.trim().length < 2) {
      next.city = "Enter your city.";
    }
    if (digitsOnly(phone).length < 6) {
      next.phone = "Enter a phone number for courier hand-off.";
    }
    return next;
  }

  function validatePayment(): Errors {
    const next: Errors = {};
    if (cardName.trim().length < 2) {
      next.cardName = "Enter the name printed on the card.";
    }
    if (!luhnValid(cardNumber)) {
      next.cardNumber =
        "Check the card number; it does not appear to be valid.";
    }
    const match = expiry.match(/^(\d{2})\/(\d{2})$/);
    if (!match) {
      next.expiry = "Use MM/YY.";
    } else {
      const month = Number(match[1]);
      const year = 2000 + Number(match[2]);
      const now = new Date();
      if (month < 1 || month > 12) {
        next.expiry = "Enter a month between 01 and 12.";
      } else if (
        year < now.getFullYear() ||
        (year === now.getFullYear() && month < now.getMonth() + 1)
      ) {
        next.expiry = "This card has expired.";
      }
    }
    if (!/^\d{3,4}$/.test(cvv)) {
      next.cvv = "Enter the 3 or 4 digit security code.";
    }
    return next;
  }

  function continueFromStep1() {
    const next = validateIdentity();
    setErrors(next);
    setSubmitError("");
    if (Object.keys(next).length === 0) setStep(2);
  }

  function continueFromStep2() {
    setErrors({});
    setStep(3);
  }

  function placeOrder() {
    const next = validatePayment();
    setErrors(next);
    setSubmitError("");
    if (Object.keys(next).length > 0) return;
    if (lines.length === 0) return;

    const now = new Date();
    const reference = `CMD-${now.getFullYear()}-${Math.floor(
      10000 + Math.random() * 90000,
    )}`;
    const order: Order = {
      reference,
      createdAt: now.toISOString(),
      email: email.trim(),
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      address: address.trim(),
      apartment: apartment.trim(),
      postalCode: postalCode.trim(),
      city: city.trim(),
      country,
      phone: phone.trim(),
      shippingMethod,
      subtotal,
      discount,
      shipping,
      tax,
      total,
      promoCode: promo,
      last4: digitsOnly(cardNumber).slice(-4),
      giftWrap,
      newsletter,
      items: lines,
    };

    try {
      window.localStorage.setItem(ORDER_KEY, JSON.stringify(order));
    } catch {
      setSubmitError(
        "Your browser could not store the order dossier. Disable private browsing or free some site storage and try again.",
      );
      return;
    }

    clearCart();
    router.push("/order/confirmed");
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step === 1) {
      continueFromStep1();
    } else if (step === 2) {
      continueFromStep2();
    } else {
      placeOrder();
    }
  }

  function applyPromo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (code === PROMO_CODE) {
      setPromo(code);
      setPromoError("");
      setPromoInput("");
      return;
    }
    setPromoError(
      code
        ? `“${code}” is not a recognised concierge code.`
        : "Enter a concierge code or gift voucher.",
    );
  }

  if (hydrated && lines.length === 0) {
    return (
      <>
        <CheckoutSubheader />
        <div className={`${styles.page} shell`}>
          <header className={styles.pageHead}>
            <span className="eyebrow">Maison AUREL</span>
            <h1 className={styles.pageTitle}>Secure Checkout</h1>
          </header>
          <div className={styles.empty}>
            <span className={styles.emptyIcon}>
              <LockIcon size={26} />
            </span>
            <h2 className={styles.emptyTitle}>Your reserve is empty</h2>
            <p className={styles.emptyText}>
              Add a formulation to your bag before proceeding to the encrypted
              dispensary.
            </p>
            <Link className="btn btnPrimary" href="/#bestsellers">
              Explore Formulations
            </Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <CheckoutSubheader />

      <div className={`${styles.page} shell`}>
        <header className={styles.pageHead}>
          <span className="eyebrow">Maison AUREL</span>
          <h1 className={styles.pageTitle}>Secure Checkout</h1>
          <p className={styles.pageLead}>
            Three encrypted steps. Your dossier is stored only in this browser.
          </p>
        </header>

        <div className={styles.layout}>
          <div className={styles.workflow}>
            <nav aria-label="Checkout progress">
              <ol className={styles.progress}>
                {[
                  "Shipping",
                  "Delivery",
                  "Payment",
                  "Confirmation",
                ].map((label, index) => {
                  const number = index + 1;
                  const done = number < step;
                  const active = number === step;
                  return (
                    <li key={label}>
                      <button
                        className={`${styles.progressStep} ${
                          done ? styles.progressDone : ""
                        } ${active ? styles.progressActive : ""}`}
                        type="button"
                        disabled={number >= step}
                        aria-current={active ? "step" : undefined}
                        onClick={() => {
                          if (number < step) {
                            setStep(number);
                            setErrors({});
                          }
                        }}
                      >
                        <span className={styles.progressBar} />
                        <span className={styles.progressLabel}>
                          <span className={styles.progressDot}>
                            {done ? <CheckIcon size={9} /> : number}
                          </span>
                          {number}. {label}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </nav>

            <form className={styles.form} onSubmit={onSubmit} noValidate>
              {step === 1 ? (
                <section
                  className={styles.card}
                  aria-labelledby="step-identity"
                >
                  <div className={styles.cardHead}>
                    <div className={styles.cardTitleWrap}>
                      <span className={styles.stepNumber}>01</span>
                      <h2 className={styles.cardTitle} id="step-identity">
                        Client Identity &amp; Destination Address
                      </h2>
                    </div>
                    <span className={styles.cardMeta}>Encrypted</span>
                  </div>

                  <TextField
                    id="email"
                    label="Bespoke Recipient Email"
                    value={email}
                    onChange={setEmail}
                    error={errors.email}
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder="name@domain.com"
                  />

                  <label className={styles.checkboxRow}>
                    <input
                      type="checkbox"
                      checked={newsletter}
                      onChange={(event) => setNewsletter(event.target.checked)}
                    />
                    <span className={styles.fakeCheck} aria-hidden="true">
                      {newsletter ? <CheckIcon size={11} /> : null}
                    </span>
                    <span>
                      Receive private reserve allocation notifications,
                      seasonal harvest gazettes, and botanical laboratory
                      bulletins.
                    </span>
                  </label>

                  <div className={styles.subhead}>
                    White-Glove Physical Destination
                  </div>

                  <div className={styles.grid2}>
                    <TextField
                      id="firstName"
                      label="First Name"
                      value={firstName}
                      onChange={setFirstName}
                      error={errors.firstName}
                      autoComplete="given-name"
                    />
                    <TextField
                      id="lastName"
                      label="Last Name"
                      value={lastName}
                      onChange={setLastName}
                      error={errors.lastName}
                      autoComplete="family-name"
                    />
                  </div>

                  <TextField
                    id="address"
                    label="Street Address & Residence Number"
                    value={address}
                    onChange={setAddress}
                    error={errors.address}
                    autoComplete="street-address"
                  />

                  <div className={styles.grid3}>
                    <TextField
                      id="apartment"
                      label="Apt, Floor, Code"
                      value={apartment}
                      onChange={setApartment}
                      autoComplete="address-line2"
                      hint="Optional"
                    />
                    <TextField
                      id="postal"
                      label="Postal Code"
                      value={postalCode}
                      onChange={setPostalCode}
                      error={errors.postalCode}
                      autoComplete="postal-code"
                      inputMode="numeric"
                      maxLength={10}
                    />
                    <TextField
                      id="city"
                      label="City"
                      value={city}
                      onChange={setCity}
                      error={errors.city}
                      autoComplete="address-level2"
                    />
                  </div>

                  <div className={styles.grid2}>
                    <div className={styles.field}>
                      <label className={styles.label} htmlFor="country">
                        Country / Territory
                      </label>
                      <select
                        id="country"
                        className={styles.select}
                        value={country}
                        autoComplete="country-name"
                        onChange={(event) => setCountry(event.target.value)}
                      >
                        {countries.map((entry) => (
                          <option key={entry} value={entry}>
                            {entry}
                          </option>
                        ))}
                      </select>
                    </div>
                    <TextField
                      id="phone"
                      label="Mobile Phone (Courier Hand-off)"
                      value={phone}
                      onChange={setPhone}
                      error={errors.phone}
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      placeholder="+33 6 84 92 11 05"
                    />
                  </div>
                </section>
              ) : null}

              {step === 2 ? (
                <section
                  className={styles.card}
                  aria-labelledby="step-delivery"
                >
                  <div className={styles.cardHead}>
                    <div className={styles.cardTitleWrap}>
                      <span className={styles.stepNumber}>02</span>
                      <h2 className={styles.cardTitle} id="step-delivery">
                        Delivery Protocol &amp; Cold-Chain Handling
                      </h2>
                    </div>
                    <span className={styles.cardMeta}>
                      Temperature Regulated
                    </span>
                  </div>

                  <div className={styles.shipList}>
                    {shippingMethods.map((method) => {
                      const selected = shippingMethod === method.id;
                      const price =
                        method.id === "express" ? method.price : standardShipping;
                      return (
                        <label
                          className={`${styles.shipOption} ${
                            selected ? styles.shipSelected : ""
                          }`}
                          key={method.id}
                        >
                          <input
                            type="radio"
                            name="shipping"
                            value={method.id}
                            checked={selected}
                            onChange={() => setShippingMethod(method.id)}
                          />
                          <span className={styles.shipBody}>
                            <span className={styles.shipTitleRow}>
                              <span className={styles.shipTitle}>
                                {method.name}
                              </span>
                              <span className={styles.shipBadge}>
                                {method.id === "white-glove" &&
                                standardShipping === 0
                                  ? "Complimentary"
                                  : method.badge}
                              </span>
                            </span>
                            <span className={styles.shipDescription}>
                              {method.description}
                            </span>
                            <span className={styles.shipMeta}>
                              <LeafIcon size={13} />
                              {method.meta}
                            </span>
                          </span>
                          <span className={styles.shipPrice}>
                            {formatPrice(price)}
                            <span>
                              {price === 0 ? "Complimentary" : "Courier"}
                            </span>
                          </span>
                        </label>
                      );
                    })}
                  </div>

                  <p className={styles.deliveryNote}>
                    <TruckIcon size={16} />
                    Orders placed before 14:00 CET are sealed and dispatched the
                    same working day from the Place Vendôme atelier.
                  </p>
                </section>
              ) : null}

              {step === 3 ? (
                <section className={styles.card} aria-labelledby="step-payment">
                  <div className={styles.cardHead}>
                    <div className={styles.cardTitleWrap}>
                      <span className={styles.stepNumber}>03</span>
                      <h2 className={styles.cardTitle} id="step-payment">
                        Payment &amp; Encrypted Settlement
                      </h2>
                    </div>
                    <span className={styles.cardMeta}>
                      <LockIcon size={13} /> 256-Bit SSL
                    </span>
                  </div>

                  <div className={styles.paymentSummary}>
                    <span className={styles.paymentMethod}>
                      <LockIcon size={15} /> Credit Card
                    </span>
                    <span className={styles.paymentTotal}>
                      {formatPrice(total)}
                    </span>
                  </div>

                  <div className={styles.field}>
                    <div className={styles.cardLabelRow}>
                      <label className={styles.label} htmlFor="cardNumber">
                        Card Number
                      </label>
                      <span className={styles.cardBrands}>
                        <span>VISA</span>
                        <span>MC</span>
                        <span>AMEX</span>
                      </span>
                    </div>
                    <input
                      id="cardNumber"
                      className={`${styles.input} ${
                        errors.cardNumber ? styles.inputError : ""
                      }`}
                      type="text"
                      inputMode="numeric"
                      autoComplete="cc-number"
                      placeholder="0000 0000 0000 0000"
                      value={cardNumber}
                      maxLength={23}
                      aria-invalid={Boolean(errors.cardNumber)}
                      aria-describedby={
                        errors.cardNumber ? "cardNumber-error" : undefined
                      }
                      onChange={(event) =>
                        setCardNumber(formatCard(event.target.value))
                      }
                    />
                    {errors.cardNumber ? (
                      <p
                        className={styles.error}
                        id="cardNumber-error"
                        role="alert"
                      >
                        {errors.cardNumber}
                      </p>
                    ) : null}
                  </div>

                  <div className={styles.paymentGrid}>
                    <TextField
                      id="cardName"
                      label="Name on Card"
                      value={cardName}
                      onChange={setCardName}
                      error={errors.cardName}
                      autoComplete="cc-name"
                    />
                    <TextField
                      id="expiry"
                      label="Expires"
                      value={expiry}
                      onChange={(value) => setExpiry(formatExpiry(value))}
                      error={errors.expiry}
                      autoComplete="cc-exp"
                      inputMode="numeric"
                      placeholder="MM/YY"
                      maxLength={5}
                    />
                    <TextField
                      id="cvv"
                      label="CVV"
                      value={cvv}
                      onChange={(value) => setCvv(digitsOnly(value).slice(0, 4))}
                      error={errors.cvv}
                      autoComplete="cc-csc"
                      inputMode="numeric"
                      placeholder="•••"
                      maxLength={4}
                    />
                  </div>

                  <label className={styles.checkboxRow}>
                    <input
                      type="checkbox"
                      checked={giftWrap}
                      onChange={(event) => setGiftWrap(event.target.checked)}
                    />
                    <span className={styles.fakeCheck} aria-hidden="true">
                      {giftWrap ? <CheckIcon size={11} /> : null}
                    </span>
                    <span>
                      Complimentary Maison gift packaging with a
                      hand-calligraphed personalised envelope.
                    </span>
                  </label>

                  {submitError ? (
                    <p className={styles.submitError} role="alert">
                      {submitError}
                    </p>
                  ) : null}
                </section>
              ) : null}

              <div className={styles.actions}>
                {step > 1 ? (
                  <button
                    className="btn btnOutline"
                    type="button"
                    onClick={() => {
                      setStep(step - 1);
                      setErrors({});
                      setSubmitError("");
                    }}
                  >
                    <ArrowLeftIcon size={15} />
                    Back
                  </button>
                ) : null}
                <button className="btn btnPrimary" type="submit">
                  {step === 1 ? (
                    <>
                      Continue to Delivery
                      <ArrowRightIcon size={15} />
                    </>
                  ) : step === 2 ? (
                    <>
                      Continue to Payment
                      <ArrowRightIcon size={15} />
                    </>
                  ) : (
                    <>
                      <LockIcon size={15} />
                      Complete Order &amp; Authorize — {formatPrice(total)}
                    </>
                  )}
                </button>
              </div>

              <p className={styles.legal}>
                By completing your transaction, you consent to AUREL’s Terms of
                Sale, Automatic Replenishment Governance, and Epigenetic
                Formulation Safeguards. All elixirs are micro-harvested and
                bottled in small batches under Ecocert Cosmos Organic
                certification.
              </p>
            </form>
          </div>

          <aside className={styles.summary} aria-labelledby="summary-title">
            <div className={styles.summaryCard}>
              <div className={styles.summaryHead}>
                <div>
                  <span className={styles.summaryEyebrow}>Your Selection</span>
                  <h2 className={styles.summaryTitle} id="summary-title">
                    Order Summary
                  </h2>
                </div>
                <span className={styles.countPill}>{itemCountLabel}</span>
              </div>

              <ul className={styles.summaryItems}>
                {lines.map((line) => (
                  <li className={styles.summaryItem} key={line.key}>
                    <div className={styles.summaryImageWrap}>
                      <img
                        src={line.image}
                        alt=""
                        width={64}
                        height={80}
                      />
                      <span className={styles.qtyBadge}>{line.qty}</span>
                    </div>
                    <div className={styles.summaryItemBody}>
                      <div className={styles.summaryItemTop}>
                        <div className={styles.summaryItemName}>
                          {line.name}
                        </div>
                        <span className={styles.summaryItemPrice}>
                          {formatPrice(line.price * line.qty)}
                        </span>
                      </div>
                      <p className={styles.summaryItemVolume}>{line.volume}</p>
                      {line.note ? (
                        <span className={styles.summaryItemNote}>
                          {line.note}
                        </span>
                      ) : null}
                      <div className={styles.summaryItemControls}>
                        <div className={styles.miniStepper}>
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${line.name}`}
                            onClick={() => setQty(line.key, line.qty - 1)}
                          >
                            <MinusIcon size={11} />
                          </button>
                          <span>{line.qty}</span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${line.name}`}
                            onClick={() => setQty(line.key, line.qty + 1)}
                          >
                            <PlusIcon size={11} />
                          </button>
                        </div>
                        <button
                          className={styles.remove}
                          type="button"
                          onClick={() => removeLine(line.key)}
                          aria-label={`Remove ${line.name} from order`}
                        >
                          <CloseIcon size={11} />
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className={styles.giftModule}>
                <div className={styles.giftHead}>
                  <span>
                    <GiftIcon size={15} />
                    Maison Privilège Duo
                  </span>
                  <span className={styles.giftFree}>Offered</span>
                </div>
                <div className={styles.giftItems}>
                  <div>
                    <img
                      src={asset("/images/checkout_aurel_skincare-3.jpg")}
                      alt="Miniature AUREL botanical serum flacon."
                      width={40}
                      height={50}
                    />
                    <span>
                      Lait Apaisant
                      <em>15 ml Vial</em>
                    </span>
                  </div>
                  <div>
                    <img
                      src={asset("/images/checkout_aurel_skincare-4.jpg")}
                      alt="Miniature AUREL Baume Regard eye balm jar."
                      width={40}
                      height={50}
                    />
                    <span>
                      Baume Regard
                      <em>5 ml Miniature</em>
                    </span>
                  </div>
                </div>
              </div>

              {promo ? (
                <div className={styles.promoApplied}>
                  <span>
                    <CheckIcon size={13} />
                    {promo} applied — 10% privilege
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setPromo(null);
                      setPromoError("");
                    }}
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form className={styles.promoForm} onSubmit={applyPromo}>
                  <label className="srOnly" htmlFor="promo">
                    Concierge code or gift voucher
                  </label>
                  <input
                    id="promo"
                    className={styles.promoInput}
                    type="text"
                    placeholder="Concierge Code or Gift Voucher"
                    value={promoInput}
                    aria-invalid={Boolean(promoError)}
                    aria-describedby={promoError ? "promo-error" : undefined}
                    onChange={(event) => {
                      setPromoInput(event.target.value);
                      if (promoError) setPromoError("");
                    }}
                  />
                  <button className={styles.promoButton} type="submit">
                    Apply
                  </button>
                </form>
              )}
              {promoError ? (
                <p className={styles.promoError} id="promo-error" role="alert">
                  {promoError}
                </p>
              ) : null}

              <div className={styles.totals}>
                <div className={styles.totalRow}>
                  <span>Formulation Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                {promo ? (
                  <div className={styles.totalRowSage}>
                    <span>Concierge Privilege (10%)</span>
                    <span>−{formatPrice(discount)}</span>
                  </div>
                ) : null}
                <div className={styles.totalRow}>
                  <span>
                    {shippingMethod === "express"
                      ? "Courrier Express Paris"
                      : "White-Glove Carbon-Neutral Courier"}
                  </span>
                  <span className={styles.free}>
                    {shipping === 0 ? "Free" : formatPrice(shipping)}
                  </span>
                </div>
                <div className={styles.totalRowSmall}>
                  <span>French TVA &amp; Duties (20%, included)</span>
                  <span>{formatPrice(tax)}</span>
                </div>

                <div className={styles.grandTotal}>
                  <div>
                    <span className={styles.grandLabel}>Total Due</span>
                    <span className={styles.grandValue}>
                      {formatPrice(total)}
                    </span>
                  </div>
                  <span className={styles.currency}>
                    EUR / Inclusive of Taxes
                  </span>
                </div>
              </div>

              <div className={styles.badges}>
                <div>
                  <StarIcon size={15} />
                  <span>
                    30-Day Tolerance
                    <em>Full dermal guarantee</em>
                  </span>
                </div>
                <div>
                  <LeafIcon size={15} />
                  <span>
                    Ecocert Cosmos
                    <em>100% Certified Organic</em>
                  </span>
                </div>
              </div>

              <div className={styles.pouchNote}>
                <FlaskIcon size={17} />
                <p>
                  Packed by hand at Place Vendôme in an unbleached raw organic
                  Normandy flax linen pouch with a botanical wax seal.
                </p>
              </div>

              <div className={styles.secureNote}>
                <ShieldIcon size={14} />
                Encrypted end-to-end. AUREL never stores your card details.
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}

function CheckoutSubheader() {
  return (
    <div className={styles.subHeader}>
      <div className={`${styles.subHeaderInner} shell`}>
        <div className={styles.subHeaderLock}>
          <LockIcon size={15} />
          <span>Tier-4 Encrypted Formulation Dispensary &amp; Vault</span>
        </div>
        <div className={styles.subHeaderMeta}>
          <a className={styles.concierge} href="tel:+33142680012">
            Maison Concierge: +33 (0)1 42 68 00 12
          </a>
          <Link className={styles.returnLink} href="/">
            <ArrowLeftIcon size={14} />
            Return to Maison
          </Link>
        </div>
      </div>
    </div>
  );
}
