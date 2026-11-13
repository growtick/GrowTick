/**
 * Growtick site settings — the ONE place for business details.
 *
 * Every value marked TODO(PRD-OQ#n) is a placeholder for an open question
 * in the PRD (section 07). Fill these in before launch; no other code changes
 * are needed. `npm run check:budgets` lists any placeholders still in use.
 */

export const site = {
  name: 'Growtick',
  tagline: 'Ideas That Move Business Forward.',
  positioning: 'Skill Academy & 360° Corporate Solutions',
  description:
    'Practical training, digital growth, finance and automation under one roof — Tally Prime courses, websites, GST notice replies, printing and corporate gifting.',

  contactName: 'Naveen Jain',
  /** E.164 without "+" — used for tel: and wa.me links. */
  phoneE164: '919513059059',
  phoneDisplay: '+91 95130 59059',
  whatsappGreeting: "Hi Growtick, I'm interested in the following services ",
  instagramHandle: 'growtick.in',
  instagramUrl: 'https://www.instagram.com/growtick.in',

  // Office address: street still to be confirmed (PRD-OQ#3). Locality from the Chickpet venue.
  address: {
    street: '',
    locality: 'Chickpet',
    city: 'Bengaluru', // placeholder city, used in page titles for local SEO
    region: 'Karnataka',
    postalCode: '',
    country: 'IN',
  },
  /** Keyless Google Maps embed (click-to-load). Confirm it lands on the Growtick listing; replace with
   *  the listing's own "Share → Embed a map" URL for an exact pin. */
  mapEmbedUrl: 'https://maps.google.com/maps?q=Growtick%2C%20Chickpet%2C%20Bengaluru&output=embed',
  /** Google Business Profile (PRD 2 §3). */
  googleBusinessUrl: 'https://share.google/ILU0uE7Niejzn4QnC',
  /** GROWTICK Academy subdomain (PRD 2 §4). */
  academyUrl: 'https://academy.growtick.in/',
  /** Google Search Console HTML-tag verification token (content="…" value only). */
  googleSiteVerification: '',
  hours: 'Mon–Sat, 10:00 am – 7:00 pm', // TODO: confirm opening hours

  // Hosting is billed monthly or yearly, based on requirements (decided by Growtick).
  hostingFee: { from: 400, to: 900, period: 'year' as 'month' | 'year', confirmed: false },

  // Course fees: on request (decided by Growtick). Brochure shared on request.
  showCourseFees: false,
} as const;

/**
 * Lead-form options that are not one of the 19 service pages (PRD 2 §4).
 * `value` is stored in leads.service; keep values stable.
 */
export const extraLeadOptions = [
  { value: 'gst-compliance-course', label: 'GST Compliance course', group: 'Courses' },
  { value: 'podcast-collaboration', label: 'Podcast / guest / collaboration', group: 'Other' },
] as const;

/** Floating points under the hero buttons (PRD 2 §2). Each opens its page. */
export const tickerItems: { label: string; href: string }[] = [
  { label: 'Tally Prime training', href: '/services/learn-in-demand-skills' },
  { label: 'GST Compliance course', href: '/academy#gst-course' },
  { label: 'Graphic design', href: '/services/photoshop-graphic-design' },
  { label: 'Websites', href: '/services/curated-static-website' },
  { label: 'Google Business listing', href: '/services/google-business-listing' },
  { label: 'Social media', href: '/services/social-media-crm-ads' },
  { label: 'AI automation', href: '/services/ai-powered-solutions' },
  { label: 'Logo animation', href: '/services/logo-animation' },
  { label: 'Printing', href: '/services/commercial-printing' },
  { label: 'Corporate gifting', href: '/services/corporate-gifting-curation' },
  { label: 'Accounting & GST', href: '/services/accounting-tally-prime' },
  { label: 'Trademark registration', href: '/services/trademark-registration' },
];

/** Team cards on the About page (PRD 2 §4). Photo: public/team/<slug>.webp, square ≥ 800 px. */
export const team = [
  { slug: 'naveen-jain', name: 'Naveen Jain', role: 'Marketing Head', intro: 'Naveen heads marketing at Growtick — websites, Google Business listings, social media and campaigns. He is usually the first person you speak to when you call.' },
  { slug: 'gaurav-jain', name: 'Gaurav Jain', role: 'Operations Head', intro: 'Gaurav runs operations — printing, corporate gifting, accounting, GST and trademark work — and makes sure every job is delivered on time.' },
  { slug: 'yash-jain', name: 'Yash Jain', role: 'Tech Lead', intro: 'Yash leads technology — websites, ecommerce stores, AI tools and automation — and keeps the Growtick website fast and secure.' },
] as const;

/** Podcast episodes; the list is hidden while empty. url: YouTube/Spotify link. */
export const podcastEpisodes: { title: string; guest?: string; language?: string; url: string }[] = [];

export const telHref = `tel:+${site.phoneE164}`;

/** WhatsApp chat link with the pre-filled greeting from the PRD. */
export function whatsappChatHref(topic?: string): string {
  const text = topic ? `${site.whatsappGreeting} ${topic}.` : `${site.whatsappGreeting}…`;
  return `https://wa.me/${site.phoneE164}?text=${encodeURIComponent(text)}`;
}

/** wa.me share link (no number) with a page link and one-line description. */
export function whatsappShareHref(url: string, line: string): string {
  return `https://wa.me/?text=${encodeURIComponent(`${line} ${url}`)}`;
}

export function hostingFeeText(): string {
  const { from, to, period, confirmed } = site.hostingFee;
  return confirmed ? `₹${from}–${to} per ${period}` : `from ₹${from}`;
}

export const pillars = [
  { id: 'skill-academy', name: 'Skill Academy', icon: 'cap' },
  { id: 'tech-finance', name: 'Tech & Finance', icon: 'bulb' },
  { id: 'web-digital', name: 'Web & Digital', icon: 'globe' },
  { id: 'creative-b2b', name: 'Creative & B2B', icon: 'palette' },
  { id: 'trademark-ip', name: 'Trademark IP', icon: 'shield' },
] as const;

export type PillarId = (typeof pillars)[number]['id'];
