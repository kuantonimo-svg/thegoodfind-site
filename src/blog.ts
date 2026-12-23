// Evidence-first guides for The Good Find.
// Each guide targets one specific buyer problem, shows how we choose up front,
// leads with quick picks, helps readers decide (or skip), and ends with a clear next step.
// Only products from the verified Amazon list are referenced (by `key`).
// Do not add prices, ratings, reviews or "we tested" claims here.

export type BlogCategory = 'home' | 'outdoor' | 'garden' | 'worth';

export type BlogProduct = {
  key?: string;
  name: string;
  url: string;
};

type QuickPick = { label: string; productKey: string; why: string };
type Decision = { productKey: string; bestFor: string; skipIf: string };
type Section = { heading: string; paragraphs?: string[]; bullets?: string[] };

export type Post = {
  slug: string;
  title: string;
  category: BlogCategory;
  categoryLabel: string;
  problem: string;
  dek: string;
  metaDescription: string;
  published: string;
  readMinutes: number;
  image: string;
  imageAlt: string;
  quickPicks: QuickPick[];
  sections: Section[];
  decisions: Decision[];
  checkBeforeBuying: string[];
  relatedPage: { href: string; label: string };
};

export const posts: Post[] = [
  {
    slug: 'calm-morning-coffee-corner',
    title: 'A Calmer Morning Corner: Two Upgrades for Coffee and Tea Lovers',
    category: 'home',
    categoryLabel: 'Home',
    problem: 'Your morning coffee or tea feels rushed, and the corner where you have it is dim and plain.',
    dek: 'Two small, specific upgrades for a slower morning routine: a gooseneck kettle for the ritual and a desk lamp for the light.',
    metaDescription:
      'A short guide to a calmer morning coffee or tea corner: a gooseneck electric kettle and an LED desk lamp, with who each is for and who should skip it.',
    published: '2026-12-23',
    readMinutes: 4,
    image: '/resources/lifestyle-kitchen-workspace.webp',
    imageAlt: 'Sunlit farmhouse kitchen table with a laptop and coffee overlooking a flower garden',
    quickPicks: [
      {
        label: 'Best for a slower, more deliberate pour',
        productKey: 'kettle',
        why: 'A gooseneck spout is the kettle style many people choose when they want a slow, controlled pour for coffee or tea.',
      },
      {
        label: 'Best for a bright, flexible reading or sipping spot',
        productKey: 'desk-lamp',
        why: 'A desk lamp gives a dim corner task lighting without switching on every overhead light first thing in the morning.',
      },
    ],
    sections: [
      {
        heading: 'The problem we are solving',
        paragraphs: [
          'A good morning routine rarely needs more stuff. It usually needs one or two things that make the moment feel intentional: a way to make the drink you like without rushing, and a corner that is pleasant to sit in.',
          'That is the whole scope of this guide. We are not ranking every kettle or lamp on the market. We picked one of each that fits this specific need.',
        ],
      },
      {
        heading: 'What to look for',
        bullets: [
          'Kettle: spout style (gooseneck for controlled pouring), capacity, and any temperature settings. Models differ, so confirm these on the listing.',
          'Lamp: how it clamps or sits on your surface, how adjustable the arm and head are, and what brightness or color settings it lists.',
          'Footprint: both should fit the counter or table you actually have, including where the cords will reach.',
        ],
      },
    ],
    decisions: [
      {
        productKey: 'kettle',
        bestFor: 'Pour-over coffee and loose-leaf tea fans who like a slower, controlled pour.',
        skipIf: 'You mostly use instant coffee or a microwave mug, or you are tight on counter space.',
      },
      {
        productKey: 'desk-lamp',
        bestFor: 'Anyone who reads, journals or works at a table or desk that gets little natural light.',
        skipIf: 'The spot already has good lighting, or you want a lamp that matches a specific decor style we have not verified.',
      },
    ],
    checkBeforeBuying: [
      'Open the Amazon listing and confirm capacity, power cord length and any temperature settings for the kettle.',
      'Confirm how the lamp mounts (clamp or base) and its brightness settings.',
      'Read the return policy and recent buyer questions on each listing.',
    ],
    relatedPage: { href: '#/home', label: 'More Home finds' },
  },
  {
    slug: 'cozy-backyard-patio-after-dark',
    title: 'Make Your Patio Feel Cozy After Dark: A Fire Pit and Lantern Pairing',
    category: 'outdoor',
    categoryLabel: 'Outdoor Living',
    problem: 'Your patio is fine in daylight, but once the sun sets nobody wants to stay outside.',
    dek: 'Two ways to give an outdoor space an evening focal point and a soft glow: a wood-burning fire pit and a pair of solar glass lanterns.',
    metaDescription:
      'A guide to making a patio or backyard feel cozy after dark with a wood-burning fire pit and solar glass lanterns, including who should skip each.',
    published: '2026-12-23',
    readMinutes: 4,
    image: '/resources/outdoor-farmhouse-porch.webp',
    imageAlt: 'Inviting farmhouse porch with wicker seating, greenery and warm lanterns',
    quickPicks: [
      {
        label: 'Best for a gathering focal point',
        productKey: 'solo-stove',
        why: 'A wood-burning fire pit gives people a place to gather around and a reason to stay outside after dark.',
      },
      {
        label: 'Best for soft light with no wiring',
        productKey: 'solar-lanterns',
        why: 'Solar lanterns charge during the day, so there is no outlet or extension cord to plan around.',
      },
    ],
    sections: [
      {
        heading: 'The problem we are solving',
        paragraphs: [
          'Outdoor spaces tend to fail in the evening for two reasons: nothing draws people in, and the light is either harsh or missing. A fire pit addresses the first. Lanterns address the second.',
          'Neither is a full patio makeover. They are two practical, relatively low-effort additions that work with the furniture you already have.',
        ],
      },
      {
        heading: 'What to look for',
        bullets: [
          'Fire pit: size and weight, what fuel it burns, and what is included. Confirm on the listing.',
          'Lanterns: whether they are solar, how many are in the pack, and what the listing says about runtime and weather resistance.',
          'Placement: a safe, level spot for the fire pit, and a place for lanterns that gets some sun during the day.',
        ],
      },
    ],
    decisions: [
      {
        productKey: 'solo-stove',
        bestFor: 'People who entertain outdoors and have the space and fuel supply for a wood fire.',
        skipIf: 'Local rules, your HOA or your lease restrict open fires, or you have no safe clearance from structures and overhanging branches.',
      },
      {
        productKey: 'solar-lanterns',
        bestFor: 'A porch, patio table or entry where you want a gentle glow without running power.',
        skipIf: 'The spot is shaded most of the day, or you want bright, task-level lighting.',
      },
    ],
    checkBeforeBuying: [
      'Check your local fire rules and HOA or lease restrictions before buying a fire pit.',
      'Confirm size, weight and what is included on the fire pit listing.',
      'Confirm the lanterns are solar and read the listed runtime and weather notes.',
    ],
    relatedPage: { href: '#/outdoor-living', label: 'More Outdoor Living finds' },
  },
  {
    slug: 'first-small-garden-starter-picks',
    title: 'Starting Your First Small Garden: Raised Beds, Hand Tools and Path Lights',
    category: 'garden',
    categoryLabel: 'Garden',
    problem: 'You want to start a small garden for herbs, flowers or vegetables but are not sure what you actually need first.',
    dek: 'Three practical starting points: a defined place to grow, a set of hand tools, and soft light for the path.',
    metaDescription:
      'A beginner-friendly guide to starting a small garden: galvanized raised beds, a hand tool set with carry bag, and solar pathway lights, with who should skip each.',
    published: '2026-12-23',
    readMinutes: 5,
    image: '/resources/garden-firepit.webp',
    imageAlt: 'Garden patio with flower planters and glowing string lights',
    quickPicks: [
      {
        label: 'Best for a defined growing space',
        productKey: 'raised-beds',
        why: 'Raised beds give herbs, flowers or vegetables a set boundary, which keeps a small garden easy to plan.',
      },
      {
        label: 'Best for getting the basics in one carry bag',
        productKey: 'garden-tools',
        why: 'A hand tool set that stores in a handbag keeps the essentials together for planting and weeding.',
      },
      {
        label: 'Best for lighting a garden path',
        productKey: 'pathway-lights',
        why: 'Solar pathway lights add a gentle glow to borders and walkways without any wiring.',
      },
    ],
    sections: [
      {
        heading: 'The problem we are solving',
        paragraphs: [
          'The hardest part of a first garden is deciding where to begin. Rather than buying everything at once, this guide covers three things that each solve one clear problem: where plants will grow, what you will use to tend them, and how you will see the path in the evening.',
        ],
      },
      {
        heading: 'What to look for',
        bullets: [
          'Raised beds: dimensions and height, because they decide how much soil you need to fill them. Confirm on the listing.',
          'Tools: which tools are in the set and how the carry bag closes. Compare against tools you already own.',
          'Path lights: solar panel placement, how many lights are in the pack, and the spacing the listing suggests.',
        ],
      },
    ],
    decisions: [
      {
        productKey: 'raised-beds',
        bestFor: 'Beginners who want a tidy, contained space for herbs, flowers or vegetables.',
        skipIf: 'You already have workable in-ground beds, or you cannot place permanent structures where you live.',
      },
      {
        productKey: 'garden-tools',
        bestFor: 'New gardeners who do not own basic hand tools yet.',
        skipIf: 'You already have hand tools you like.',
      },
      {
        productKey: 'pathway-lights',
        bestFor: 'A garden path or border that gets some daytime sun.',
        skipIf: 'The path is shaded most of the day, or you want bright security-style lighting.',
      },
    ],
    checkBeforeBuying: [
      'Measure your space and compare it with the raised bed dimensions on the listing.',
      'Work out how much soil you will need to fill the beds.',
      'Compare the tool set with tools you already own.',
    ],
    relatedPage: { href: '#/garden', label: 'More Garden finds' },
  },
  {
    slug: 'smart-bird-feeder-with-camera-worth-it',
    title: 'Is a Smart Bird Feeder With a Camera Worth It? A Look at the Birdfy 2',
    category: 'worth',
    categoryLabel: 'Worth Discovering',
    problem: 'You like the idea of watching birds, but you are rarely outside at the right moment to see who visits.',
    dek: 'A camera feeder lets you see backyard visitors from the kitchen or the couch. Here is what the listing says, who it suits, and who should skip it.',
    metaDescription:
      'Is a smart bird feeder with a camera and AI bird identification worth it? What the Birdfy 2 listing says, who it suits and who should skip it.',
    published: '2026-12-23',
    readMinutes: 5,
    image: '/resources/garden-firepit.webp',
    imageAlt: 'Garden patio with flower planters and glowing string lights',
    quickPicks: [
      {
        label: 'Best for watching birds without going outside',
        productKey: 'bird-feeder',
        why: 'The listing describes a feeder with a built-in camera, so you can see visitors from indoors.',
      },
    ],
    sections: [
      {
        heading: 'The problem we are solving',
        paragraphs: [
          'Birds are easy to enjoy and hard to catch. They show up while you are at work, in the shower or in another room. A camera feeder moves the viewing spot indoors.',
        ],
      },
      {
        heading: 'What the Amazon listing says',
        bullets: [
          'Camera with a wide-angle view and automatic video recording.',
          'Connects over 2.4GHz Wi-Fi.',
          'Solar powered, with a 9000mAh battery.',
          'AI bird identification, with lifetime bird ID listed as free.',
          'Two-way audio, free cloud storage and Alexa support.',
        ],
        paragraphs: [
          'These details come from the seller listing as of our last check. We have not tested this product, and features can change, so confirm each one on the listing.',
        ],
      },
      {
        heading: 'What to look for',
        bullets: [
          'Wi-Fi reach: the listing says 2.4GHz, so check that your signal reaches where you would hang it.',
          'Sun: the feeder is solar powered, so consider how much daylight the spot gets.',
          'View: pick a place you can enjoy from a window or a favorite chair.',
        ],
      },
    ],
    decisions: [
      {
        productKey: 'bird-feeder',
        bestFor: 'Casual bird fans who would love to see visitors from the kitchen, patio door or garden window.',
        skipIf: 'Your Wi-Fi does not reach the spot, you prefer a simple no-app feeder, or you would rather not have a camera outside.',
      },
    ],
    checkBeforeBuying: [
      'Confirm your 2.4GHz Wi-Fi reaches the spot where you would hang the feeder.',
      'Re-read the listing for features, storage terms and what is included.',
      'Check the return policy and recent buyer questions.',
    ],
    relatedPage: { href: '#/worth-discovering', label: 'More Worth Discovering' },
  },
];

const esc = (s: string): string =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function findPost(slug: string): Post | undefined {
  return posts.find(post => post.slug === slug);
}

const DISCLOSURE =
  '<div class="callout blog-disclosure"><strong>Affiliate disclosure.</strong> As an Amazon Associate I earn from qualifying purchases. Some links on this page are affiliate links, which means we may earn a commission at no extra cost to you. Prices, details and availability are set by Amazon and may change.</div>';

const METHODOLOGY =
  '<aside class="how-we-choose" aria-labelledby="how-we-choose"><h2 id="how-we-choose">How we choose</h2><ul>' +
  '<li><strong>One problem per guide.</strong> We start with a specific need, not a broad category.</li>' +
  '<li><strong>Verified listings.</strong> Every product here was found on Amazon US and its listing checked before we included it.</li>' +
  '<li><strong>Clear purpose.</strong> We favor products whose listing makes plain what you get and what it is for.</li>' +
  '<li><strong>Honest about limits.</strong> We have not tested these products hands-on, and we do not publish prices or ratings because they change. Always confirm details on the listing.</li></ul></aside>';

function lookup(products: BlogProduct[], key: string): BlogProduct {
  const product = products.find(item => item.key === key);
  if (!product) throw new Error('Unknown blog product key: ' + key);
  return product;
}

function buyButton(product: BlogProduct): string {
  return (
    '<a class="button button-primary" href="' +
    esc(product.url) +
    '" target="_blank" rel="noopener noreferrer sponsored nofollow">View on Amazon <span aria-hidden="true">↗</span></a>' +
    '<p class="affiliate-note">Affiliate link. As an Amazon Associate I earn from qualifying purchases.</p>'
  );
}

export function blogIndexPage(): string {
  const cards = posts
    .map(
      post =>
        '<a class="blog-card" href="#/blog/' + post.slug + '">' +
        '<img src="' + post.image + '" alt="' + esc(post.imageAlt) + '" loading="lazy" />' +
        '<div class="blog-card-body"><p class="blog-kicker">' + esc(post.categoryLabel) + ' · ' + post.readMinutes + ' min read</p>' +
        '<h2>' + esc(post.title) + '</h2><p>' + esc(post.dek) + '</p><span class="blog-more">Read the guide →</span></div></a>',
    )
    .join('');
  return (
    '<p class="crumbs"><a href="#top">The Good Find</a> / Guides</p>' +
    '<h1>Guides for Everyday Finds</h1><hr class="gold-line" />' +
    '<p class="lede">Short, specific buying guides. Each one tackles a single problem, shows how we choose, and tells you who a product is for and who should skip it.</p>' +
    DISCLOSURE +
    '<div class="blog-grid">' + cards + '</div>'
  );
}

export function blogPostPage(post: Post, products: BlogProduct[]): string {
  const picks = post.quickPicks
    .map(pick => {
      const product = lookup(products, pick.productKey);
      return (
        '<li class="quick-pick"><p class="blog-kicker">' + esc(pick.label) + '</p><h3>' + esc(product.name) + '</h3><p>' + esc(pick.why) + '</p>' +
        buyButton(product) + '</li>'
      );
    })
    .join('');
  const sections = post.sections
    .map(
      section =>
        '<h2>' + esc(section.heading) + '</h2>' +
        (section.paragraphs ?? []).map(text => '<p class="lede">' + esc(text) + '</p>').join('') +
        (section.bullets ? '<ul class="blog-list">' + section.bullets.map(b => '<li>' + esc(b) + '</li>').join('') + '</ul>' : ''),
    )
    .join('');
  const decisions = post.decisions
    .map(item => {
      const product = lookup(products, item.productKey);
      return (
        '<div class="decision"><h3>' + esc(product.name) + '</h3>' +
        '<p><strong>Best for:</strong> ' + esc(item.bestFor) + '</p>' +
        '<p><strong>Skip it if:</strong> ' + esc(item.skipIf) + '</p>' + buyButton(product) + '</div>'
      );
    })
    .join('');
  return (
    '<p class="crumbs"><a href="#top">The Good Find</a> / <a href="#/blog">Guides</a> / ' + esc(post.categoryLabel) + '</p>' +
    '<article class="blog-post"><p class="blog-kicker">' + esc(post.categoryLabel) + ' · ' + post.readMinutes + ' min read</p>' +
    '<h1>' + esc(post.title) + '</h1><hr class="gold-line" />' +
    '<p class="lede"><strong>The problem:</strong> ' + esc(post.problem) + '</p>' +
    DISCLOSURE +
    '<img class="blog-hero" src="' + post.image + '" alt="' + esc(post.imageAlt) + '" />' +
    METHODOLOGY +
    '<h2>Quick picks</h2><ul class="quick-picks">' + picks + '</ul>' +
    sections +
    '<h2>Who it is for, and who should skip it</h2><div class="decisions">' + decisions + '</div>' +
    '<h2>Before you buy</h2><ul class="blog-list">' + post.checkBeforeBuying.map(item => '<li>' + esc(item) + '</li>').join('') + '</ul>' +
    '<p class="affiliate-note">We have not tested these products. Product details, prices and availability come from Amazon and may change.</p>' +
    '<p><a class="text-link" href="' + post.relatedPage.href + '">' + esc(post.relatedPage.label) + ' →</a></p>' +
    '</article>'
  );
}
