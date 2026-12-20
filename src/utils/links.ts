import { SITE_URL } from "@/consts.ts";

/** Attributes that open a link in a new tab when it leaves the site. Spread onto every `a` with a dynamic or external `href`. */
export function externalLink(href?: string): { target?: "_blank"; rel?: "noopener" } {
  if (!href || !/^(https?:)?\/\//i.test(href)) return {};
  const site = new URL(SITE_URL).hostname.replace(/^www\./, "");
  const host = new URL(href, SITE_URL).hostname.replace(/^www\./, "");
  return host === site ? {} : { target: "_blank", rel: "noopener" };
}
