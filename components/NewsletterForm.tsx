"use client";

import { useId, useState, type FormEvent } from "react";
import { ArrowRightIcon, CheckIcon } from "@/components/Icons";
import styles from "./NewsletterForm.module.css";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

export function NewsletterForm({ inverted = false }: { inverted?: boolean }) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");
  const [message, setMessage] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = email.trim();
    if (!value) {
      setStatus("error");
      setMessage("Enter your email address to join the Gazette.");
      return;
    }
    if (!EMAIL_PATTERN.test(value)) {
      setStatus("error");
      setMessage("That address is not quite right. Use the form name@domain.com.");
      return;
    }
    setStatus("success");
    setMessage(
      `Your allocation is registered. The next AUREL Gazette will arrive at ${value}.`,
    );
    setEmail("");
  }

  return (
    <div
      className={`${styles.wrap} ${inverted ? styles.inverted : ""}`}
    >
      {status === "success" ? (
        <div className={styles.success} role="status">
          <span className={styles.successIcon}>
            <CheckIcon size={18} />
          </span>
          <p className={styles.successText}>{message}</p>
          <button
            className={styles.reset}
            type="button"
            onClick={() => {
              setStatus("idle");
              setMessage("");
            }}
          >
            Use another address
          </button>
        </div>
      ) : (
        <form className={styles.form} onSubmit={onSubmit} noValidate>
          <label className="srOnly" htmlFor={`${id}-email`}>
            Email address for the AUREL Gazette
          </label>
          <div className={styles.field}>
            <input
              id={`${id}-email`}
              className={styles.input}
              type="email"
              name="email"
              autoComplete="email"
              placeholder="Enter your email address"
              value={email}
              aria-invalid={status === "error"}
              aria-describedby={
                status === "error" ? `${id}-error` : `${id}-hint`
              }
              onChange={(event) => {
                setEmail(event.target.value);
                if (status === "error") {
                  setStatus("idle");
                  setMessage("");
                }
              }}
            />
            <button className={styles.submit} type="submit">
              <span>Subscribe</span>
              <ArrowRightIcon size={15} />
            </button>
          </div>
          {status === "error" ? (
            <p className={styles.error} id={`${id}-error`} role="alert">
              {message}
            </p>
          ) : (
            <p className={styles.hint} id={`${id}-hint`}>
              Early access to seasonal harvests and clinical trial
              announcements. No more than one letter each month.
            </p>
          )}
        </form>
      )}
    </div>
  );
}
