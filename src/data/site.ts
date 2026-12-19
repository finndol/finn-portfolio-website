import type { ImageMetadata } from "astro";

const projectImages = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/images/projects/*/*.jpg",
  { eager: true },
);
const testimonialImages = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/images/testimonials/*.png",
  { eager: true },
);
const videoImages = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/images/videos/*.jpg",
  { eager: true },
);

const projectImage = (slug: string, name: string) =>
  projectImages[`/src/assets/images/projects/${slug}/${name}.jpg`].default;
const projectGallery = (slug: string) =>
  Object.entries(projectImages)
    .filter(([path]) => path.includes(`/${slug}/`) && /\/0[3-9]\.jpg$/.test(path))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, mod]) => mod.default);
const testimonialImage = (name?: string) =>
  name
    ? testimonialImages[`/src/assets/images/testimonials/${name}.png`]?.default
    : undefined;
const videoImage = (name: string) =>
  videoImages[`/src/assets/images/videos/${name}.jpg`].default;

export type Tool = "figma" | "webflow";

export interface Project {
  slug: string;
  title: string;
  /** Two-line heading on the project page. */
  headline: [string, string];
  summary: string;
  description: string;
  year: string;
  liveSite: string;
  tools: Tool[];
  /** Taller cover in the masonry list. */
  tall?: boolean;
  cover: ImageMetadata;
  heroDesktop: ImageMetadata;
  heroMobile: ImageMetadata;
  gallery: ImageMetadata[];
}

const project = (
  p: Omit<Project, "cover" | "heroDesktop" | "heroMobile" | "gallery">,
): Project => ({
  ...p,
  cover: projectImage(p.slug, "cover"),
  heroDesktop: projectImage(p.slug, "01"),
  heroMobile: projectImage(p.slug, "02"),
  gallery: projectGallery(p.slug),
});

export const projects: Project[] = [
  project({
    slug: "antler-homepage-redesign",
    title: "Antler homepage redesign",
    headline: ["Antler", "Homepage"],
    summary:
      "I redesigned Antler's homepage with a bento grid and improved user experience.",
    description:
      "Our primary objective was to improve how users navigate the site. By introducing a bento grid layout, I made it easier for visitors to discover key pages faster, creating a cleaner, more intuitive experience that reflects Antler’s forward-thinking approach to venture capital.",
    year: "2025",
    liveSite: "https://www.antler.co/",
    tools: ["figma", "webflow"],
  }),
  project({
    slug: "antler-investors-page",
    title: "Antler Investor's page",
    headline: ["Antler Investors", "Landing Page"],
    summary:
      "A new investor's page highlighting Antler’s global network, with a trust-focused design.",
    description:
      "I designed a new investor’s page for Antler with a focus on building trust and credibility. We elevated social proof by showcasing more investor testimonials and highlighting key partnerships—all presented in a clean, modern layout that reflects the calibre of Antler’s global network.",
    year: "2025",
    liveSite: "https://www.antler.co/investors",
    tools: ["figma", "webflow"],
    tall: true,
  }),
  project({
    slug: "styx-urban-investments",
    title: "STYX Urban Investments",
    headline: ["STYX Urban", "Investments"],
    summary:
      "Modernised the brand and migrated to Webflow—giving STYX control and a standout online presence.",
    description:
      "I led a brand refresh and Webflow migration for STYX Urban Investments, giving them a bold new digital presence. The modern site not only helps them stand out visually—it also empowers their team to make updates independently through a fully integrated Webflow CMS.",
    year: "2024",
    liveSite: "https://www.styx.city/",
    tools: ["webflow"],
  }),
  project({
    slug: "gold-silver-plans",
    title: "Gold & Silver Plans",
    headline: ["Gold and", "Silver Plans"],
    summary:
      "Webflow site with full product CMS, built for clarity, credibility, and easy product management.",
    description:
      "A modern website for Gold & Silver Plans. The build included a fully integrated CMS for their precious metal products, allowing for easy updates and dynamic content. The result: a sleek, professional site that reflects the value of their offering.",
    year: "2024",
    liveSite: "https://www.americangoldandsilverplans.com/",
    tools: ["figma", "webflow"],
  }),
];

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  logo?: ImageMetadata;
  logoAlt?: string;
  avatar?: ImageMetadata;
}

const testimonial = (
  t: Omit<Testimonial, "logo" | "avatar"> & { logo?: string; avatar: string },
): Testimonial => ({
  ...t,
  logo: testimonialImage(t.logo),
  avatar: testimonialImage(t.avatar),
});

export const testimonials: Testimonial[] = [
  testimonial({
    quote:
      "Finn has been fantastic to work with across four projects now. He's always great at communicating and delivers a high quality result. We've only had positive experiences with Finn and would highly recommend!",
    name: "Ethan Neville",
    role: "Co-founder, Dialog Studio",
    logo: "dialog",
    logoAlt: "Dialog Studio",
    avatar: "ethan-neville",
  }),
  testimonial({
    quote:
      "Finn's combined webflow and design expertise has made working with him enjoyable and effective. He always comes to the table with new ideas on how best to execute and is consistently able to troubleshoot issues as they are raised.",
    name: "Annabel Hodges",
    role: "VP of Marketing, Antler",
    logo: "antler",
    logoAlt: "Antler",
    avatar: "annabel-hodges",
  }),
  testimonial({
    quote:
      "I am truly impressed by Finn's creativity, expertise, and commitment to excellence. Without hesitation, I would recommend him to anyone seeking a talented and reliable web designer.",
    name: "Florian Fischer",
    role: "Co-founder, STYX Investments",
    logo: "styx",
    logoAlt: "STYX",
    avatar: "florian-fischer",
  }),
  testimonial({
    quote:
      "Finn is a highly enthusiastic web designer who knows his stuff! His innovative mindset and startup mentality makes him a valuable asset to any marketer or creative.",
    name: "Ryan Hayward",
    role: "CEO, Insert Frame",
    logo: "insert-frame",
    logoAlt: "Insert Frame",
    avatar: "ryan-hayward",
  }),
  testimonial({
    quote:
      "Thank you Finn! Have thoroughly enjoyed working with you to bring our website to life. Love it! You’re the best!",
    name: "Kiri Hoverd",
    role: "Harcourts Hoverd & Co",
    logo: "harcourts",
    logoAlt: "Harcourts",
    avatar: "kiri-hoverd",
  }),
  testimonial({
    quote:
      "Was a pleasure working with you. We love our new website and have already received a lot of positive feedback from customers and partners.",
    name: "Thomas Nann",
    role: "CEO of Allegro Energy",
    avatar: "thomas-nann",
  }),
  testimonial({
    quote:
      "Thank you Finn for being an impeccable professional, designer, developer, and strategist.",
    name: "Marta Rocamora",
    role: "CEO of GroundInn",
    logo: "groundinn",
    logoAlt: "GroundInn",
    avatar: "marta-rocamora",
  }),
];

export interface Video {
  title: string;
  category: string;
  href: string;
  thumbnail: ImageMetadata;
}

export const videos: Video[] = [
  {
    title: "Full LinkedIn Course for Web Designers",
    category: "Design",
    href: "https://www.youtube.com/watch?v=3Ym96RMb2Zg",
    thumbnail: videoImage("linkedin-course"),
  },
  {
    title: "Reacting to Wise’s amazing Design System",
    category: "Design",
    href: "https://www.youtube.com/watch?v=4CEncp4AotE",
    thumbnail: videoImage("wise-design-system"),
  },
  {
    title: "A day in my life (designer & developer)",
    category: "Design",
    href: "https://www.youtube.com/watch?v=T9Fc8I0fH3I",
    thumbnail: videoImage("day-in-my-life"),
  },
  {
    title: "Gold & Silver Plans Case Study",
    category: "Design",
    href: "https://www.youtube.com/watch?v=CAfFJfVBj4Y",
    thumbnail: videoImage("gold-silver-case-study"),
  },
  {
    title: "Reacting to a cool VC website",
    category: "Design",
    href: "https://www.youtube.com/watch?v=2--RALXDU8U",
    thumbnail: videoImage("cool-vc-website"),
  },
];
