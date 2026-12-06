import type { Metadata } from "next";
import ClientDeck from "@/components/private-decks/ClientDeck";
import "@/components/private-decks/pdk.css";

export const metadata: Metadata = {
  title: "Private presentation | Dibiz",
  robots: { index: false, follow: false, nocache: true },
  referrer: "no-referrer",
};

export default async function DeckLinkPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  return <div className="pdk"><ClientDeck token={token} /></div>;
}
