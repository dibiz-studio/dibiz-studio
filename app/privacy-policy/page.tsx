import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";
import { PRIVACY_MD } from "@/lib/legal";

const TITLE = "Privacy Policy | Dibiz Studio";
const DESCRIPTION = "How Dibiz Studio collects, uses and protects personal information on dibizstudio.in, and the choices and rights you have.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/privacy-policy" },
  openGraph: { url: "/privacy-policy", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE] },
};

export default function PrivacyPolicyPage() {
  return <LegalPage label="Privacy Policy" title="Privacy" accent="Policy" path="/privacy-policy" description={DESCRIPTION} markdown={PRIVACY_MD} />;
}
