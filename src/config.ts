/**
 * Site-wide settings.
 *
 * Everything that is shared between pages lives here: site identity, SEO defaults,
 * navigation, footer, social links and contact details. Page-specific text lives in
 * the page itself (src/pages/*), and long-form content in src/content/.
 *
 * Keep `SITE.url` in sync with `site` in astro.config.mjs (used for canonical URLs).
 */

/* ----- SITE ----- */
export const SITE = {
  name: 'Company Name',
  /** Default <title> for pages that don't set one. */
  title: 'Company Name',
  /** Pattern for page titles. `%s` is replaced by the page title. */
  titleTemplate: '%s | Company Name',
  description: 'A short, plain description of what this site is about (150–160 characters works best for search results).',
  url: 'https://example.com',
  locale: 'en',
  /** Default social preview image, path inside /public. Leave empty to omit. */
  ogImage: '',
  /** `index, follow` for production. Use `noindex, nofollow` while the site is private. */
  robots: 'index, follow',
  keywords: [] as string[],
  /** Show the light/dark toggle in the navbar. Bulma follows the OS setting either way. */
  themeToggle: true,
} as const;

/* ----- CONTACT ----- */
export const CONTACT = {
  email: 'hello@example.com',
  phone: '+00 000 000 0000',
  address: ['Street 123', 'City, Country'],
  hours: 'Monday to Friday, 9:00–17:00',
  /**
   * Where the contact form posts to (Formspree, Netlify Forms, your own API…).
   * While empty, the form is shown but disabled.
   */
  formAction: '',
};

/* ----- NAVIGATION ----- */
export interface NavLink {
  label: string;
  href: string;
  /** Opens in a new tab with rel="noopener noreferrer". */
  external?: boolean;
}
export interface NavItem extends NavLink {
  /** Turns the item into a Bulma navbar dropdown. */
  children?: NavLink[];
}

export const NAV: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  {
    label: 'Services',
    href: '/services/',
    children: [
      { label: 'Overview', href: '/services/' },
      { label: 'Plans', href: '/services/#plans' },
      { label: 'FAQ', href: '/services/#faq' },
    ],
  },
  { label: 'Blog', href: '/blog/' },
];

/** Call-to-action button on the right of the navbar. Set to `null` to hide it. */
export const NAV_CTA: NavLink | null = { label: 'Contact', href: '/contact/' };

/* ----- FOOTER ----- */
export interface FooterColumn {
  title: string;
  links: NavLink[];
}

export const FOOTER = {
  /** Short line under the site name in the footer. */
  tagline: 'One sentence about the organization.',
  columns: [
    {
      title: 'Site',
      links: [
        { label: 'About', href: '/about/' },
        { label: 'Services', href: '/services/' },
        { label: 'Blog', href: '/blog/' },
      ],
    },
    {
      title: 'Support',
      links: [
        { label: 'Contact', href: '/contact/' },
        { label: 'FAQ', href: '/services/#faq' },
        { label: 'Privacy', href: '/privacy/' },
      ],
    },
  ] satisfies FooterColumn[],
};

/* ----- ICONS ----- */
/** Names available in components/Icon.astro. Add the SVG there when adding a name here. */
export type IconName =
  | 'arrow-right'
  | 'arrow-left'
  | 'external'
  | 'check'
  | 'calendar'
  | 'mail'
  | 'phone'
  | 'map-pin'
  | 'clock'
  | 'copy'
  | 'sun'
  | 'moon'
  | 'github'
  | 'linkedin'
  | 'x'
  | 'instagram'
  | 'layers'
  | 'shield'
  | 'chart';

/* ----- SOCIALS ----- */
export interface Social {
  label: string;
  href: string;
  icon: IconName;
}

export const SOCIALS: Social[] = [
  { label: 'GitHub', href: 'https://github.com/', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: 'linkedin' },
];

/* ----- BLOG ----- */
export const BLOG = {
  title: 'Blog',
  description: 'News, notes and updates.',
  /** How many posts the home page shows. */
  homeCount: 3,
};

/* ----- SEO HELPERS ----- */
/** Props every layout accepts. All optional: missing values fall back to SITE. */
export interface DefaultProps {
  title?: string;
  description?: string;
  /** Social preview image (path in /public or absolute URL). */
  image?: string;
  robots?: string;
  keywords?: string[];
  /** Open Graph type: `article` for blog posts, `website` for everything else. */
  type?: 'website' | 'article';
}

export interface ResolvedMeta {
  title: string;
  description: string;
  image: string;
  robots: string;
  keywords: string;
  type: 'website' | 'article';
}

/** Fills in missing page metadata from SITE and applies the title template. */
export function withDefaults(props: DefaultProps = {}): ResolvedMeta {
  return {
    title: props.title ? SITE.titleTemplate.replace('%s', props.title) : SITE.title,
    description: props.description ?? SITE.description,
    image: props.image ?? SITE.ogImage,
    robots: props.robots ?? SITE.robots,
    keywords: (props.keywords ?? SITE.keywords).join(', '),
    type: props.type ?? 'website',
  };
}
