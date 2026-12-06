import type { Metadata } from "next";
import AdminApp from "@/components/private-decks/AdminApp";
import { isAdmin } from "@/lib/private-decks/auth";
import "@/components/private-decks/pdk.css";

export const metadata: Metadata = {
  title: "Admin | Dibiz",
  robots: { index: false, follow: false, nocache: true },
};
export const dynamic = "force-dynamic";

export default async function AdminPage() {
  return <div className="pdk"><AdminApp authed={await isAdmin()} /></div>;
}
