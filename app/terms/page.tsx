import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";
import { TERMS_MD } from "@/lib/legal";

const TITLE = "Terms of Use | Dibiz Studio";
const DESCRIPTION = "The terms that apply when you use dibizstudio.in, including our services, private presentations, content and limitation of liability.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/terms" },
  openGraph: { url: "/terms", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE] },
};

export default function TermsPage() {
  return <LegalPage label="Terms of Use" title="Terms of" accent="Use" path="/terms" description={DESCRIPTION} markdown={TERMS_MD} />;
}
