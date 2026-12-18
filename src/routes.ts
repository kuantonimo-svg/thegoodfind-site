import { articles, blogIndexIntro } from './blog';

/** Canonical production origin. Used for canonical links, Open Graph URLs, the sitemap and Pinterest Save links. */
export const SITE_URL = 'https://thegoodfind-woad.vercel.app';
export const SITE_NAME = 'The Good Find';
export const DEFAULT_TITLE = 'The Good Find | Thoughtful Finds for Everyday Living';
export const DEFAULT_DESCRIPTION =
  'A thoughtfully curated collection for home, outdoor living, garden and lifestyle. Discover useful finds and shop with confidence.';
export const DEFAULT_IMAGE = '/resources/home-farmhouse-living-room.webp';
export const BLOG_INDEX_TITLE = 'The Good Find Journal | The Good Find';

export type PageMeta = {
  /** Path without leading or trailing slash. Empty string is the home page. */
  path: string;
  title: string;
  description: string;
  image: string;
  type: 'website' | 'article';
};

const staticPages: PageMeta[] = [
  { path: '', title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, image: DEFAULT_IMAGE, type: 'website' },
  {
    path: 'home',
    title: 'Home Finds | The Good Find',
    description: 'Little details that make a house feel like home: cozy accents, practical helpers and thoughtful lighting for every room.',
    image: '/resources/home-farmhouse-living-room.webp',
    type: 'website',
  },
  {
    path: 'outdoor-living',
    title: 'Outdoor Living Finds | The Good Find',
    description: 'Porch, patio and backyard finds for outdoor lighting, relaxing and entertaining.',
    image: '/resources/outdoor-farmhouse-porch.webp',
    type: 'website',
  },
  {
    path: 'garden',
    title: 'Garden Finds | The Good Find',
    description: 'Useful garden finds for growing herbs, flowers and vegetables, and for lighting up paths and borders.',
    image: '/resources/garden-firepit.webp',
    type: 'website',
  },
  {
    path: 'lifestyle',
    title: 'Lifestyle Finds | The Good Find',
    description: 'Everyday products for travel, work and daily routines that are worth having.',
    image: '/resources/lifestyle-kitchen-workspace.webp',
    type: 'website',
  },
  {
    path: 'worth-discovering',
    title: 'Worth Discovering | The Good Find',
    description: 'Interesting products, clever inventions and unexpected finds worth a closer look.',
    image: '/resources/outdoor-farmhouse-porch.webp',
    type: 'website',
  },
  {
    path: 'worth-discovering/smart-bird-feeder',
    title: 'Smart Bird Feeder With Camera | The Good Find',
    description:
      'A smart bird feeder with a built-in camera lets you watch the birds from the kitchen, the patio or the garden. Details come from the Amazon listing; we have not tested it.',
    image: '/resources/outdoor-farmhouse-porch.webp',
    type: 'website',
  },
  {
    path: 'blog',
    title: BLOG_INDEX_TITLE,
    description: blogIndexIntro,
    image: DEFAULT_IMAGE,
    type: 'website',
  },
];

export const allPages: PageMeta[] = [
  ...staticPages,
  ...articles.map(
    (a): PageMeta => ({
      path: 'blog/' + a.slug,
      title: a.title + ' | ' + SITE_NAME,
      description: a.description,
      image: a.image,
      type: 'article',
    }),
  ),
];

export function pageMetaFor(path: string): PageMeta | undefined {
  return allPages.find(p => p.path === path);
}

export function pageUrl(path: string): string {
  return SITE_URL + (path ? '/' + path : '/');
}

/** Convert a legacy hash route such as "#/blog/some-slug" to a path ("blog/some-slug"), or null. */
export function legacyHashToPath(hash: string): string | null {
  if (!hash.startsWith('#/')) return null;
  return hash.slice(2).replace(/\/+$/, '');
}
