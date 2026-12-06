import type { Metadata } from "next";
import { OrderClient } from "@/components/OrderClient";

export const metadata: Metadata = {
  title: "Order Confirmed & Tracking",
  description:
    "Your AUREL formulation reserve is confirmed. Follow its cold-chain journey from the Place Vendôme atelier.",
  robots: { index: false, follow: false },
};

export default function OrderConfirmedPage() {
  return <OrderClient />;
}
