// Centralized content for Dibiz Studio — mirrors the approved HTML preview.

export const siteConfig = {
  name: "Dibiz Studio",
  email: "team@dibizsolution.com",
  phone: "+91 8928186991",
  phoneHref: "tel:+918928186991",
  address: "1112, 9, Business Bay Malad, behind Evershine Mall, Ram Nagar, Malad West, Mumbai, Maharashtra 400064",
  whatsappNumber: "918928186991", // country code + number, no "+"
  mapsUrl: "https://maps.app.goo.gl/eVX7LMx7ytCcTSnX6", // Google Business Profile
  gaId: "G-2HX5GNQV80", // Google Analytics 4 — property "Dibiz Studio Website"
};

/** WhatsApp chat link with a pre-filled message. Every call-to-action button on the site uses this. */
export function waLink(message: string) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

// Pre-filled messages, one per button, so the team can tell where each lead came from.
export const waMessages = {
  header: "Hi Dibiz Studio, I'd like to schedule a discovery call for my brand.",
  hero: "Hi Dibiz Studio, I saw your website and want to scale my brand with content & tech. Can we talk?",
  about: "Hi Dibiz Studio, I'd like to know how you can help grow my D2C brand end-to-end.",
  process: "Hi Dibiz Studio, I'd like to start with the audit step of your 6-step process for my brand.",
  homeCta: "Hi Dibiz Studio, I'm ready to fix the leaks and scale my brand. Can we schedule a call?",
};

export const primaryNav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/case-studies" },
  { label: "Blog", href: "/blog" },
  { label: "Career", href: "/career" },
];

// ---------- Homepage data ----------

// Hero reels: short, light 14-second loops (each has a .webp poster with the same name, shown while it loads).
// Zouk "Un-corporative", Bloom Astra "4 of Us", Fuaark breaking-news ad, Bloom Astra Hygiene Wash ad.
export const heroReelCol1Videos = [
  "/media/hero-1.mp4",
  "/media/hero-2.mp4",
];

export const heroReelCol2Videos = [
  "/media/hero-3.mp4",
  "/media/hero-4.mp4",
];

export const heroTrustAvatars = [
  "/media/nfHihiND3hFVe8PsrYPUstbAcQ-opt.jpg",
  "/media/3I9yi7BmKFs7ilmb0ijcCQZSZfo-opt.jpg",
  "/media/CqJ0xMtE2jw5wg8qA63IwRzImN0-opt.jpg",
  "/media/vYFurv3Bhpru2Pn28GNGdN5WOk-opt.jpg",
];

export const revealAvatars = [
  "/media/nfHihiND3hFVe8PsrYPUstbAcQ-opt.jpg",
  "/media/3I9yi7BmKFs7ilmb0ijcCQZSZfo-opt.jpg",
  "/media/CqJ0xMtE2jw5wg8qA63IwRzImN0-opt.jpg",
  "/media/vYFurv3Bhpru2Pn28GNGdN5WOk-opt.jpg",
];

export const solutionTags = [
  "Quality",
  "Trustworthiness",
  "Personalization",
  "Passion",
  "Reliability",
  "Collaboration",
  "Customer Focus",
  "Innovation",
  "Long-Term Relationships",
  "Positive Experience",
];


export const services = [
  {
    img: "/content-production-opt.jpg",
    icon: "document",
    title: "Content Production",
    desc: "Content built to test decisions — not just look good. Different hooks, angles, and narratives to identify what actually persuades customers.",
  },
  {
    img: "/performance-marketing-opt.jpg",
    icon: "chart",
    title: "Performance Marketing",
    desc: "We scale only what has proven demand. Spend follows clarity — so ads amplify winners instead of funding experiments.",
  },
  {
    img: "/website-app-opt.jpg",
    icon: "monitor",
    title: "Website & App Development",
    desc: "We design buying journeys, not pages. Clear messaging, reduced friction, and structure that helps customers decide faster.",
  },
  {
    img: "/brand-community-opt.jpg",
    icon: "badge",
    title: "Brand & Community",
    desc: "We help brands earn trust before they try to capture demand. Positioning, audience language, and conversations that make people care — not just follow.",
  },
];

// Work videos in the home page strip. Videos with a brand and title show a label and can be
// played with sound (tap the card); the rest play silently as before.
export type ShowcaseVideo = { src: string; brand?: string; title?: string; poster?: string };

export const showcaseVideos: ShowcaseVideo[] = [
  { src: "/media/work/zouk-uncorporative.mp4", poster: "/media/work/zouk-uncorporative.webp", brand: "Zouk", title: "Un-corporative · web series" },
  { src: "/media/work/bloomastra-4-of-us.mp4", poster: "/media/work/bloomastra-4-of-us.webp", brand: "Bloom Astra", title: "4 of Us · miniseries" },
  { src: "/media/work/fuaark-breaking-news.mp4", poster: "/media/work/fuaark-breaking-news.webp", brand: "Fuaark", title: "Meta & YouTube ad" },
  { src: "/media/work/bloomastra-hygiene-wash.mp4", poster: "/media/work/bloomastra-hygiene-wash.webp", brand: "Bloom Astra", title: "Hygiene Wash ad" },
  ...[
  "/media/2cRaGXoqp3li478ahynlBhHdFVY.mp4",
  "/media/y6h39yIDfAXzl69CR2hoZNLm6rU.mp4",
  "/media/fea9UlfgjDLjqT6Wu4glTZ3HiQw.mp4",
  "/media/dL2Vor2pVUbjU3Z4tUjk9dvjw7k.mp4",
  "/media/I3a2OqmMkXHOJAPYL4sGaNhloQ.mp4",
  "/media/FD15bMczRSZSR7S9sc0YjwnYAEI.mp4",
  ].map((src) => ({ src })),
];

// Client logos, one per brand, trimmed to the same padding (files in public/about/logos).
// Light or white logos sit on a dark tile so they stay visible.
export type ClientLogo = { slug: string; name: string; dark?: boolean };
export const clientLogos: ClientLogo[] = [
  { slug: "mindwise", name: "Mindwise", dark: true },
  { slug: "zouk", name: "Zouk" },
  { slug: "fuaark", name: "Fuaark" },
  { slug: "la-bella", name: "La Bella" },
  { slug: "teknovace", name: "Teknovace" },
  { slug: "signature", name: "Signature" },
  { slug: "the-quad", name: "The Quad", dark: true },
  { slug: "four-buttons", name: "Four Buttons" },
  { slug: "nostrum", name: "Nostrum" },
  { slug: "munchilicious", name: "Munchilicious" },
  { slug: "aayush", name: "Aayush Wellness" },
  { slug: "bloomastra", name: "Bloom Astra" },
  { slug: "tmkoc", name: "Taarak Mehta Ka Ooltah Chashmah" },
  { slug: "don-julio", name: "Don & Julio" },
  { slug: "aerowalk", name: "Aerowalk" },
  { slug: "xyxx", name: "XYXX", dark: true },
  { slug: "suyu", name: "SUYU", dark: true },
];
export const clientLogoSrc = (l: ClientLogo) => `/about/logos/${l.slug}.webp`;

export const brandLogos = [
   "/mindwise.png",
   "/zoukLogo.webp",
   "/fuaarkLogo.webp",
  "/media/dWuG7k1iQ35t2GZRRGRBgoT7JA.png",
  "/media/FtFBrOXGmBZEuSQdGrCX9DRZFys.png",
  "/media/EKIg7UwGoNlP7sWXhlEICPVqQSw.png",
  "/media/42uw6mAdV1cb0u4kNtCWunB84D0.png",
  "/media/Tw1Q3rUISOWGx5PYiPbA9za0.png",
  "/media/fW2oTFGlR1VMsN0jdrk2dz80U0.png",
  "/media/scRuT5EB43drAGAD0XCb5LLyXI.png",
  "/media/rotIrOEyR90yUNpNHJJK7N2DO4.png",
  "/media/2TfVEtFuQqFPstaixiY074iP4XM.png",
  "/media/3GVWCeQ3nV0VxQy4lkQRqnoejg.png",
  "/media/eQMFC3BzVjQWLjudFIARb9ivDA8.png",
  "/media/PanybpCnMAXRTAjbssfFuVp358.png",
  "/media/gW2ts0Cp7QuvpCGyO7mxJYkHy0.png",
  "/media/F0AMqzRJotPJXSpwXAUDohu1zQ.png",
  "/media/SZa5Gv2tTc5qzQDS7keWZfIGU80.png",
  "/media/7vOqsI3iJJqYZ11ZtOIfHlWZg.png",
  "/media/9pJTGCvgRz2YYvXsME5eOoF1zI.webp",
  "/media/Hb21mCtV3oFIQvpAUbSwvFkAD78.png",
  "/media/389TxZ93sTIafgLT8WJ0BS9LggA.png",
  "/media/ezIJTwfMinn0V9xrOOKg75Pg1M.png",
];

export const howItWorksSteps = [
  { num: "01.", title: "Audit", desc: "Find the leaks. We audit content, conversion, retention, and performance data to see where growth is breaking and money is leaking." },
  { num: "02.", title: "Strategy", desc: "Decide what wins. Pick one core category. Build 10 high-variance ad directions. Set CAC, ROAS, and payback targets." },
  { num: "03.", title: "Test", desc: "Prove it fast. Run micro-tests on hooks, formats, and angles to identify what actually works." },
  { num: "04.", title: "Build", desc: "Create the hero. Double down on winning ads. Align landing pages and messaging for conversions." },
  { num: "05.", title: "Scale", desc: "Spend with confidence. Scale Meta & Google only on proven directions — no guesswork, no waste." },
  { num: "06.", title: "Optimise", desc: "Compound growth. Weekly creative refresh, CRO, and retention improvements to protect margins and grow profitably." },
];

export type Testimonial = {
  quote: string;
  hook: string;
  name: string;
  role: string;
  img: string;
};

export const testimonials: Testimonial[] = [
  {
    quote: "Working with Dibiz was a great experience. The micro-drama series turned out really well, our audience loved it, and the performance was great. Looking forward to doing more together!",
    hook: "Our audience loved the series",
    name: "Founder ✓",
    role: "Zouk",
    img: "/zoukLogoo.png",
  },
  {
    quote: "Dibiz has been handling everything from content to performance marketing and tech for almost a year now. Great team, great experience, and happy with the growth we’ve seen together.",
    hook: "Almost a year of growth together",
    name: "Founder ✓",
    role: "bloomastra",
    img: "/bloomastraLogo.png",
  },
  {
    quote: "Dibiz has helped us build Mindwise from the ground up, from our website and content to production and Meta ads. We’ve started seeing sales, and it’s been great having them as our end-to-end growth partner.",
    hook: "From the ground up to sales",
    name: "Founder ✓",
    role: "Mindwise",
    img: "/mindwise log00-removebg-preview.jpg",
  },
  {
    quote: "Dibiz has been a great creative partner for us, consistently delivering 20–30 Meta ad creatives every month. The ads have been performing well, and the team has been great to work with.",
    hook: "20–30 ad creatives every month",
    name: "Team ✓",
    role: "XYXX",
    img: "/xyxxLogo.jpg",
  },
  {
    quote: "Dibiz really understands Meta and what makes creatives work. Their brand recall and top-of-funnel ads have been performing well, and it’s been great working with the team.",
    hook: "Creatives that drive brand recall",
    name: "Team ✓",
    role: "Fuaark",
    img: "/fuaarkLogoo.jpg",
  },
  {
    quote: "Dibiz has been handling everything for us, from brand positioning and content to influencer marketing, performance ads, and website management. The team has played a big role in our growth, and it’s been a great partnership.",
    hook: "Your end-to-end growth partner",
    name: "Team ✓",
    role: "Signature",
    img: "/SignatureeLogo.webp",
  },
];

export const coverflowVideos = [
  "/media/f8thHMYrHUu8jnxsaIhcbTmcXWg.mp4",
  "/media/dL2Vor2pVUbjU3Z4tUjk9dvjw7k.mp4",
  "/media/I3a2OqmMkXHOJAPYL4sGaNhloQ.mp4",
  "/media/y6h39yIDfAXzl69CR2hoZNLm6rU.mp4",
  "/media/fea9UlfgjDLjqT6Wu4glTZ3HiQw.mp4",
];

// ---------- Career page data ----------

export const careerStats = [
  { icon: "grid", num: "8", label: "Open Roles" },
  { icon: "pin", num: "Malad", label: "Mumbai HQ" },
  { icon: "bolt", num: "AI-Assisted", label: "Hiring Process" },
  { icon: "calendar", num: "4 Steps", label: "Application to Offer" },
];

export const cultureCards = [
  { emoji: "🚀", title: "Real Ownership", desc: "Work directly on live brand campaigns from day one — not busywork, actual client outcomes." },
  { emoji: "🎯", title: "Fast Growth", desc: "A small, high-output team means faster learning curves and quicker paths to bigger roles." },
  { emoji: "🤝", title: "Collaborative Culture", desc: "Strategy, content, and design teams work side by side — no silos, no long approval chains." },
];

export type Position = {
  icon: string;
  title: string;
  tag: string;
  desc: string;
  applyUrl: string;
};

export const positions: Position[] = [
  {
    icon: "🎬",
    title: "Junior Video Editor",
    tag: "Content",
    desc: "Edit short-form content, reels, social media videos, and client content for multiple brands.",
    applyUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfF3njVtIGouXdSS3ipYsiLn-adWFPY-z3IYiTN7-vlTpw_LQ/viewform",
  },
  {
    icon: "🎨",
    title: "Graphic Designer",
    tag: "Design",
    desc: "Develop social media creatives, ad creatives, branding assets, and marketing visuals.",
    applyUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdJZlp9aQKtz4hsRjBtpegB1Yhg2-_Jx_D9RlAp7sNEpzxGBA/viewform",
  },
  {
    icon: "💬",
    title: "Social Media & Client Relationship Intern",
    tag: "Internship",
    desc: "Support social media management, client communication, content coordination, and campaign execution.",
    applyUrl: "https://docs.google.com/forms/d/e/1FAIpQLSeqIRtg_suqGx9wdkhEgCUyl0E4FIwq36wJZA5BQswHV4tCQg/viewform",
  },
  {
    icon: "🧠",
    title: "Brand Strategist",
    tag: "Strategy",
    desc: "Shape brand positioning, campaign direction, and strategic messaging for growth-focused clients.",
    applyUrl: "https://docs.google.com/forms/d/e/1FAIpQLScMMGNZVBKa099x3X8hCJHDYTsy6ThSYP3r9GaaCKaAFtYDTw/viewform",
  },
  {
    icon: "🎥",
    title: "Creative Strategy & Content Production",
    tag: "Content",
    desc: "Plan concepts and oversee content production across campaigns, shoots, and social formats.",
    applyUrl: "https://docs.google.com/forms/d/e/1FAIpQLSekYlimIQo9lzWBrQiYUEkm3K2y7RGeH4H9GExlZb3APUGAXA/viewform",
  },
  {
    icon: "📈",
    title: "Junior Business Development",
    tag: "Growth",
    desc: "Support lead generation, outreach, partnerships, and new client growth conversations.",
    applyUrl: "https://docs.google.com/forms/d/e/1FAIpQLSc_IaumAOEGd7HfqbbcGfp45U5RrlD48JSlSdx6g7TddzdnBA/viewform",
  },
  {
    icon: "📱",
    title: "Social Media Manager",
    tag: "Content",
    desc: "Manage social calendars, publishing, community coordination, and performance-led content execution.",
    applyUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdtwjLmJi5MqUXxTu81e2_Ce4VobM0qzEVSAnEdePFbQr9Psg/viewform",
  },
  {
    icon: "💻",
    title: "Web Developer",
    tag: "Tech",
    desc: "Build responsive websites, landing pages, and digital experiences for client campaigns.",
    applyUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfVjRrCCZ5vaPBVqNBJZ_nELWvn2GC71_12qsi3fyG3Xx5B-g/viewform",
  },
];

export const hiringProcessSteps = [
  { num: "01.", title: "Application", desc: "Submit your application along with your portfolio or relevant work samples." },
  { num: "02.", title: "Profile Review", desc: "Our team reviews your profile against the role's requirements and current openings." },
  { num: "03.", title: "Shortlisting & Assignment", desc: "Shortlisted candidates receive a short, practical assignment relevant to the role." },
  { num: "04.", title: "Final Interview", desc: "A final conversation to discuss fit, expectations, and next steps — then an offer." },
];
