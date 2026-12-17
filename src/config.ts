/**
 * Site-wide settings.
 *
 * Shared site identity, SEO defaults, navigation, typography and contact details.
 *
 * Keep `SITE.url` in sync with `site` in astro.config.mjs (used for canonical URLs).
 */

/* ----- SITE ----- */
export const SITE = {
  name: 'Portfolio',
  /** Default <title> for pages that don't set one. */
  title: 'Portfolio',
  /** Pattern for page titles. `%s` is replaced by the page title. */
  titleTemplate: '%s | Portfolio',
  description: 'A portfolio of selected work, skills and services.',
  url: 'https://example.com',
  locale: 'en',
  /** Default social preview image, path inside /public. Leave empty to omit. */
  ogImage: '',
  /** `index, follow` for production. Use `noindex, nofollow` while the site is private. */
  robots: 'index, follow',
  keywords: [] as string[],
  /** Show the light/dark toggle in the sidebar. Bulma follows the OS setting either way. */
  themeToggle: true,
} as const;

export const FONTS = {
  primary: {
    family: 'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    weights: { regular: 400, semibold: 600, bold: 700 },
  },
  code: {
    family: 'ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace',
    weights: { regular: 400 },
  },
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
  /** Matching section ID on the home page for sidebar links. */
  section?: string;
}

export const NAV: NavItem[] = [
  { label: 'Home', href: '/', section: 'home' },
  { label: 'About', href: '/#about', section: 'about' },
  { label: 'Services', href: '/#services', section: 'services' },
  { label: 'Projects', href: '/projects/', section: 'projects' },
  { label: 'Contact', href: '/#contact', section: 'contact' },
];

/** Sidebar call-to-action. Set to `null` to hide it. */
export const NAV_CTA: NavLink | null = { label: 'Contact', href: '/#contact' };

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
        { label: 'Projects', href: '/projects/' },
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

/* ----- PROJECTS ----- */
export const PROJECTS = {
  title: 'Projects',
  description: 'Selected projects and case studies.',
  /** How many projects the home page shows. */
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
  /** Open Graph type: `article` for long-form project pages, `website` otherwise. */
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
