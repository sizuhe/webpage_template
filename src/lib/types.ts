import type { IconName } from '../config';

/** One breadcrumb entry. The last crumb (current page) needs no href. */
export interface Crumb {
  label: string;
  href?: string;
}

/** One item of <FeatureList>. */
export interface Feature {
  title: string;
  text: string;
  icon?: IconName;
  /** Optional "Learn more" link under the text. */
  href?: string;
}
