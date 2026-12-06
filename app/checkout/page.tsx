import type { Metadata } from "next";
import { CheckoutClient } from "@/components/CheckoutClient";

export const metadata: Metadata = {
  title: "Secure Checkout",
  description:
    "Complete your AUREL formulation reserve through the encrypted Maison dispensary.",
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
