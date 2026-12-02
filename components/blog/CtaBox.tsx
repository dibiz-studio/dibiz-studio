import { waLink } from "@/lib/site-data";
import s from "@/app/blog/blog.module.css";

// Both buttons open WhatsApp; the pre-filled message says which page the lead came from.
export default function CtaBox({
  title = "Want this done for your brand?",
  text = "Tell us where your growth is stuck. We'll tell you honestly what we would fix first across your ads, content and website.",
  context = "blog",
}: {
  title?: string;
  text?: string;
  /** Where the box sits, e.g. `blog`, `article "Meta Ads for Fashion Brands"`, `Performance Marketing page`. */
  context?: string;
}) {
  const talk = waLink(`Hi Dibiz Studio, I read your ${context} and would like to talk about growing my brand.`);
  const chat = waLink(`Hi Dibiz Studio, I read your ${context} and have a question.`);
  return (
    <div className={s.cta} role="complementary">
      <div>
        <p className={s.ctaTitle}>{title}</p>
        <p className={s.ctaText}>{text}</p>
      </div>
      <div className={s.ctaActions}>
        <a href={talk} target="_blank" rel="noopener noreferrer" className={s.btnPrimary} data-cta="audit-box">
          Talk to Our Team ↗
        </a>
        <a href={chat} target="_blank" rel="noopener noreferrer" className={s.btnGhost} data-cta="audit-box">
          Chat on WhatsApp
        </a>
      </div>
    </div>
  );
}
