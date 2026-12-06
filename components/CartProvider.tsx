"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CartLine } from "@/lib/data";

const STORAGE_KEY = "aurel:bag";

type AddInput = Omit<CartLine, "key" | "qty">;

type CartContextValue = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  hydrated: boolean;
  isOpen: boolean;
  addItem: (input: AddInput, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  removeLine: (key: string) => void;
  clearCart: () => void;
  openBag: () => void;
  closeBag: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function lineKey(input: AddInput): string {
  return [input.productId, input.volume, input.note ?? ""].join("|");
}

function isCartLine(value: unknown): value is CartLine {
  if (!value || typeof value !== "object") return false;
  const line = value as Partial<CartLine>;
  return (
    typeof line.key === "string" &&
    typeof line.productId === "string" &&
    typeof line.slug === "string" &&
    typeof line.name === "string" &&
    typeof line.volume === "string" &&
    typeof line.image === "string" &&
    typeof line.alt === "string" &&
    typeof line.price === "number" &&
    typeof line.qty === "number" &&
    Number.isInteger(line.qty) &&
    line.qty > 0
  );
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setLines(parsed.filter(isCartLine));
        }
      }
    } catch {
      setLines([]);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // Storage can be unavailable in private browsing; the bag still works in memory.
    }
  }, [lines, hydrated]);

  const addItem = useCallback((input: AddInput, qty = 1) => {
    const key = lineKey(input);
    const amount = Math.max(1, Math.floor(qty));
    setLines((current) => {
      const existing = current.find((line) => line.key === key);
      if (existing) {
        return current.map((line) =>
          line.key === key ? { ...line, qty: line.qty + amount } : line,
        );
      }
      return [...current, { ...input, key, qty: amount }];
    });
    setIsOpen(true);
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setLines((current) =>
      current.flatMap((line) => {
        if (line.key !== key) return [line];
        const next = Math.floor(qty);
        return next < 1 ? [] : [{ ...line, qty: next }];
      }),
    );
  }, []);

  const removeLine = useCallback((key: string) => {
    setLines((current) => current.filter((line) => line.key !== key));
  }, []);

  const clearCart = useCallback(() => setLines([]), []);
  const openBag = useCallback(() => setIsOpen(true), []);
  const closeBag = useCallback(() => setIsOpen(false), []);

  const { count, subtotal } = useMemo(() => {
    return lines.reduce(
      (totals, line) => ({
        count: totals.count + line.qty,
        subtotal: totals.subtotal + line.price * line.qty,
      }),
      { count: 0, subtotal: 0 },
    );
  }, [lines]);

  const value = useMemo(
    () => ({
      lines,
      count,
      subtotal,
      hydrated,
      isOpen,
      addItem,
      setQty,
      removeLine,
      clearCart,
      openBag,
      closeBag,
    }),
    [
      lines,
      count,
      subtotal,
      hydrated,
      isOpen,
      addItem,
      setQty,
      removeLine,
      clearCart,
      openBag,
      closeBag,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return context;
}
