/** Site name. Appended to every page title and used as `og:site_name`. */
export const SITE_NAME = "Finn Dollimore";
/** Shown after the site name on the home page title. */
export const SITE_TAGLINE = "Web Designer & Webflow Partner";
/** Fallback meta description for pages that don't set their own. */
export const SITE_DESCRIPTION =
  "Modern Webflow websites, custom-built for your marketing team.";
/** Canonical origin. Resolves canonical URLs, social images, and the sitemap. */
export const SITE_URL = "https://www.finndollimore.com";
/** BCP 47 locale tag used to format dates and numbers. */
export const SITE_LOCALE = "en-AU";
/** Routes excluded from search and the sitemap. Surrounding slashes are ignored. */
export const NOINDEX_ROUTES: string[] = ["/404"];
/** Contact form endpoint. Defaults to the site's own Worker route; PUBLIC_CONTACT_ENDPOINT overrides it. */
export const CONTACT_ENDPOINT: string =
  import.meta.env.PUBLIC_CONTACT_ENDPOINT || "/api/contact";
/** Social profiles. */
export const LINKEDIN_URL = "https://linktw.in/gzUlgM";
export const YOUTUBE_URL = "https://linktw.in/RTIoiL";
export const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@finndollimore";
