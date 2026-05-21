// Global default values for meta tags and other page properties
export const DEFAULT_TITLE = "Default global title";
export const DEFAULT_DESCRIPTION = "Default global description";
export const DEFAULT_ROBOTS = "noindex, nofollow";
export const DEFAULT_KEYWORDS = "";

export const DEFAULT_AUTHOR = "Your Name";





// Types and helper to apply defaults to page props
export interface DefaultProps {
    title?: string;
    description?: string;
    robots?: string;
    keywords?: string;
}

export function withDefaults(props: DefaultProps) {
    const title = props.title?.trim() ? props.title : DEFAULT_TITLE;
    const description = props.description?.trim() ? props.description : DEFAULT_DESCRIPTION;
    const robots = props.robots?.trim() ? props.robots : DEFAULT_ROBOTS;
    const keywords = props.keywords?.trim() ? props.keywords : DEFAULT_KEYWORDS;

    return { title, description, robots, keywords };
}
