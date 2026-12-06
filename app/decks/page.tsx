import type { Metadata } from "next";
import ClientDeck from "@/components/private-decks/ClientDeck";
import "@/components/private-decks/pdk.css";

export const metadata: Metadata = {
  title: "Private presentation | Dibiz",
  robots: { index: false, follow: false, nocache: true },
  referrer: "no-referrer",
};

/** Code entry for people who got a code instead of a link. */
export default function DecksPage() {
  return <div className="pdk"><ClientDeck /></div>;
}
