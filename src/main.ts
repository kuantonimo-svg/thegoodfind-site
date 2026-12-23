import './styles.css';
import './pages.css';
import { articles, blogIndexIntro, type Article } from './blog';
import { SITE_URL, SITE_NAME, DEFAULT_TITLE, DEFAULT_DESCRIPTION, DEFAULT_IMAGE, pageMetaFor, pageUrl, legacyHashToPath, imageUrlFor, PUZZLE_URL, PUZZLE_PRICE, PUZZLE_IMAGES } from './routes';

type Category = 'home' | 'outdoor' | 'garden' | 'lifestyle';
type Product = {
  name: string;
  blurb: string;
  category: Category;
  label: string;
  /** Optional true product photo (e.g. Amazon SiteStripe image-only link). Falls back to an editorial scene photo. */
  imageUrl?: string;
  points: string[];
  url: string;
  keywords: string;
  featured?: boolean;
  id?: string;
  /** Our own product, sold through our store (not an Amazon affiliate link). */
  own?: boolean;
};

const TAG = 'thegoodfin069-20';
const amazonSearch = (query: string) =>
  'https://www.amazon.com/s?k=' + query + '&tag=' + TAG;
const amazonProduct = (asin: string) =>
  'https://www.amazon.com/dp/' + asin + '?tag=' + TAG;

// Editorial scene photography (not product shots). Each category cycles through
// crops of its photo so neighbouring cards do not look identical.
const scenePhotos: Record<Category, Array<{ src: string; pos: string }>> = {
  home: [
    { src: '/resources/home-farmhouse-living-room.webp', pos: '20% 50%' },
    { src: '/resources/home-farmhouse-living-room.webp', pos: '80% 50%' },
    { src: '/resources/lifestyle-kitchen-workspace.webp', pos: '30% 50%' },
  ],
  outdoor: [
    { src: '/resources/outdoor-farmhouse-porch.webp', pos: '25% 50%' },
    { src: '/resources/garden-firepit.webp', pos: '50% 50%' },
    { src: '/resources/outdoor-farmhouse-porch.webp', pos: '80% 50%' },
  ],
  garden: [
    { src: '/resources/garden-firepit.webp', pos: '15% 50%' },
    { src: '/resources/outdoor-farmhouse-porch.webp', pos: '60% 60%' },
    { src: '/resources/garden-firepit.webp', pos: '90% 50%' },
  ],
  lifestyle: [
    { src: '/resources/lifestyle-kitchen-workspace.webp', pos: '20% 50%' },
    { src: '/resources/lifestyle-kitchen-workspace.webp', pos: '55% 50%' },
    { src: '/resources/lifestyle-kitchen-workspace.webp', pos: '90% 50%' },
    { src: '/resources/home-farmhouse-living-room.webp', pos: '50% 60%' },
  ],
};

const products: Product[] = [
  {
    name: 'Cozy Autumn Cabin puzzle, 1014 pieces',
    blurb: 'Our own lakeside cabin scene, made for slow evenings and holiday tables. ' + PUZZLE_PRICE + ' plus shipping.',
    category: 'home',
    label: 'Our own',
    imageUrl: PUZZLE_IMAGES.front,
    points: ['28.50 x 19.02 in, glossy finish', 'Boxed with the puzzle artwork'],
    url: PUZZLE_URL,
    keywords: 'jigsaw puzzle cabin autumn lake gift cozy 1000 1014 piece home game',
    id: 'cabin-puzzle',
    own: true,
  },
  {
    name: 'Cosori gooseneck electric kettle',
    blurb: 'A simple upgrade for a slower, more intentional coffee or tea ritual.',
    category: 'home',
    label: 'Home',
    points: ['A considered countertop addition', 'For coffee and tea moments'],
    url: 'https://link.amazon/B03uyINHi',
    keywords: 'cosori gooseneck electric kettle coffee tea kitchen',
  },
  {
    name: 'LEPOWER LED desk lamp',
    blurb: 'Thoughtful task lighting for a desk, reading nook or quiet corner.',
    category: 'home',
    label: 'Home',
    points: ['Flexible task lighting', 'A simple finishing touch'],
    url: 'https://link.amazon/B09oaZXCI',
    keywords: 'lepower led desk lamp reading light home office',
  },
  {
    name: 'A cordless vacuum',
    blurb: 'A practical helper for quick cleanups and everyday resets.',
    category: 'home',
    label: 'Home',
    points: ['Made for everyday tidying', 'A useful home essential'],
    url: 'https://link.amazon/B0dAQkuq6',
    keywords: 'cordless stick vacuum cleaning tidy floors',
  },
  {
    name: 'Birdfy 2 smart bird feeder with camera',
    blurb: 'Invite a little more nature into the everyday view from your window.',
    category: 'outdoor',
    label: 'Outdoor Living',
    points: ['A smart feeder with a built-in camera', 'A reason to pause and watch'],
    url: 'https://link.amazon/B0eRioYZt',
    keywords: 'bird feeder backyard garden outdoor birdwatching',
    featured: true,
    id: 'bird-feeder',
  },
  {
    name: 'Solo Stove Bonfire smokeless fire pit',
    blurb: 'A wood-burning fire pit for evenings on the patio or around the backyard.',
    category: 'outdoor',
    label: 'Outdoor Living',
    points: ['Made for backyard gatherings', 'A cozy focal point outdoors'],
    url: 'https://link.amazon/B07UlPQu5',
    keywords: 'solo stove bonfire smokeless fire pit patio backyard wood burning',
  },
  {
    name: 'Solar glass lanterns, 2 pack',
    blurb: 'A warm finishing touch for a porch, patio or outdoor table.',
    category: 'outdoor',
    label: 'Outdoor Living',
    points: ['Adds a welcoming glow', 'Lovely for outdoor gatherings'],
    url: 'https://link.amazon/B00hwsFaz',
    keywords: 'solar glass lantern outdoor patio porch lighting',
  },
  {
    name: 'Solar pathway lights, 8 pack, cool white',
    blurb: 'A simple way to bring a soft glow to garden paths and borders.',
    category: 'garden',
    label: 'Garden',
    points: ['8 pack in cool white with 3 heights', 'IP65 rated per the listing'],
    url: 'https://link.amazon/B0cRYxBcX',
    keywords: 'solar pathway lights outdoor garden landscaping yard cool white ip65',
  },
  {
    name: 'Land Guard galvanized raised garden beds, 2 pack',
    blurb: 'Create a dedicated spot for herbs, flowers or seasonal vegetables.',
    category: 'garden',
    label: 'Garden',
    points: ['A defined growing space', 'For flowers, herbs or vegetables'],
    url: 'https://link.amazon/B0c8KOzYq',
    keywords: 'raised garden bed galvanized planter vegetable herbs flowers',
  },
  {
    name: 'Heavy-duty garden tool set with handbag',
    blurb: 'A tidy set of hand tools for planting, weeding and everyday garden care.',
    category: 'garden',
    label: 'Garden',
    points: ['Hand tools in one carry bag', 'Handy for beds and planters'],
    url: 'https://link.amazon/B0cWn9ukr',
    keywords: 'garden tool set hand tools trowel gardening gift',
  },
  {
    name: 'BAGAIL packing cubes, 8 set',
    blurb: 'Bring a little order to a suitcase, weekend bag or carry-on.',
    category: 'lifestyle',
    label: 'Lifestyle',
    points: ['Helps organize travel essentials', 'Useful for trips big and small'],
    url: 'https://link.amazon/B0dSp1DGs',
    keywords: 'packing cubes luggage organizer suitcase travel',
  },
  {
    name: 'Owala FreeSip insulated bottle, 32 oz',
    blurb: 'An easy everyday companion for the desk, the gym and the road.',
    category: 'lifestyle',
    label: 'Lifestyle',
    points: ['Reusable everyday essential', 'Easy to bring along'],
    url: 'https://link.amazon/B023xhpvn',
    keywords: 'owala freesip insulated stainless steel water bottle reusable hydration',
  },
  {
    name: 'Govee Dual Smart Plug, 4 pack',
    blurb: 'A simple way to start a smart home setup with lamps and small appliances.',
    category: 'lifestyle',
    label: 'Lifestyle',
    points: ['15A, WiFi and Bluetooth, 2-in-1 design', 'An easy smart home starter'],
    url: 'https://link.amazon/B00Pts73c',
    keywords: 'govee dual smart plug 4 pack wifi bluetooth outlet smart home',
  },
  {
    name: 'Beats Studio Pro over-ear headphones',
    blurb: 'Over-ear headphones for commutes, calls and quiet moments.',
    category: 'lifestyle',
    label: 'Lifestyle',
    points: ['40-hour battery per the listing', 'Active noise cancelling per the listing'],
    url: 'https://link.amazon/B057lh0oH',
    keywords: 'beats studio pro over-ear headphones anc noise cancelling bluetooth audio travel',
  },
];

const categories: Array<{ key: 'all' | Category; label: string }> = [
  { key: 'all', label: 'All finds' },
  { key: 'home', label: 'Home' },
  { key: 'outdoor', label: 'Outdoor Living' },
  { key: 'garden', label: 'Garden' },
  { key: 'lifestyle', label: 'Lifestyle' },
];

const grid = document.querySelector<HTMLElement>('#grid');
const filters = document.querySelector<HTMLElement>('#filters');
const searchInput = document.querySelector<HTMLInputElement>('#search');
const sortSelect = document.querySelector<HTMLSelectElement>('#sort');
const empty = document.querySelector<HTMLElement>('#empty');
const count = document.querySelector<HTMLElement>('#count');

if (!grid || !filters || !searchInput || !sortSelect || !empty || !count) {
  throw new Error('The Good Find shop interface could not be initialized.');
}

let activeCategory: 'all' | Category = 'all';

filters.innerHTML = categories
  .map(({ key, label }, index) =>
    '<button type="button" class="filter-button' +
    (index === 0 ? ' active' : '') +
    '" data-category="' +
    key +
    '" aria-pressed="' +
    String(index === 0) +
    '">' +
    label +
    '</button>',
  )
  .join('');

function productArt(product: Product, index: number): string {
  const inCategory = products.filter(p => p.category === product.category);
  const scenes = scenePhotos[product.category];
  const scene = scenes[inCategory.indexOf(product) % scenes.length];
  const real = Boolean(product.imageUrl);
  // Real product photos get the product name as alt text; scene photos are decorative.
  return (
    '<div class="product-art art-' +
    product.category +
    (real ? ' has-product-photo' : '') +
    '"><img src="' +
    (product.imageUrl || scene.src) +
    '" alt="' +
    (real ? product.name.replace(/"/g, '&quot;') : '') +
    '" width="1400" height="788" loading="lazy" decoding="async" style="object-position:' +
    scene.pos +
    '"><span class="product-category">' +
    product.label +
    '</span></div>'
  );
}

function productCard(product: Product, index: number): string {
  const points = product.points.map(point => '<li>' + point + '</li>').join('');
  return (
    '<article class="product-card"' +
    (product.id ? ' id="' + product.id + '"' : '') +
    '>' +
    productArt(product, index) +
    '<div class="product-content"><p class="product-kicker">' +
    (product.own ? 'FROM THE GOOD FIND' : 'THE GOOD FIND EDIT') +
    '</p><h3>' +
    product.name +
    '</h3><p class="product-description">' +
    product.blurb +
    '</p><ul class="product-points">' +
    points +
    '</ul><a class="product-link" href="' +
    product.url +
    (product.own
      ? '" target="_blank" rel="noopener">Shop the puzzle <span aria-hidden="true">↗</span></a><p class="affiliate-note">Our own product, sold through our Printify store. <a href="/cabin-puzzle">See the details</a>.</p></div>'
      : '" target="_blank" rel="noopener noreferrer sponsored nofollow">View on Amazon <span aria-hidden="true">↗</span></a><p class="affiliate-note">Affiliate link. As an Amazon Associate I earn from qualifying purchases.</p></div>') +
    '</article>'
  );
}

function render(): void {
  const query = searchInput.value.trim().toLowerCase();
  let visible = products.filter(product => {
    const matchesCategory =
      activeCategory === 'all' || product.category === activeCategory;
    const searchable = (
      product.name +
      ' ' +
      product.blurb +
      ' ' +
      product.keywords +
      ' ' +
      product.label
    ).toLowerCase();
    return matchesCategory && (!query || searchable.includes(query));
  });

  if (sortSelect.value === 'az') {
    visible = visible.slice().sort((a, b) => a.name.localeCompare(b.name));
  }

  grid.innerHTML = visible.map((p, i) => productCard(p, i)).join('');
  empty.hidden = visible.length > 0;
  count.hidden = visible.length === 0;
  count.textContent =
    'Showing ' +
    visible.length +
    ' of ' +
    products.length +
    ' curated finds. Details for Amazon products are provided by Amazon.';
}

function chooseCategory(category: 'all' | Category): void {
  activeCategory = category;
  filters.querySelectorAll<HTMLButtonElement>('button[data-category]').forEach(button => {
    const selected = button.dataset.category === category;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  render();
}

filters.addEventListener('click', event => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  const button = target.closest<HTMLButtonElement>('button[data-category]');
  if (!button) return;
  const selected = button.dataset.category;
  if (selected && categories.some(item => item.key === selected)) {
    chooseCategory(selected as 'all' | Category);
  }
});

searchInput.addEventListener('input', render);
sortSelect.addEventListener('change', render);

document.querySelectorAll<HTMLElement>('[data-collection]').forEach(link => {
  link.addEventListener('click', () => {
    const selected = link.dataset.collection;
    if (selected && categories.some(item => item.key === selected)) {
      chooseCategory(selected as Category);
    }
  });
});

document.querySelectorAll<HTMLElement>('[data-spotlight-category]').forEach(link => {
  link.addEventListener('click', () => chooseCategory('outdoor'));
});

render();

type PageInfo = {
  title: string;
  headline: string;
  intro: string;
  category: Category | 'worth';
  keywordTitle: string;
};

const pageInfo: Record<string, PageInfo> = {
  home: {
    title: 'Home Finds',
    headline: 'Beautiful Finds for a More Comfortable Home',
    intro: 'Little details that make a house feel like home: cozy accents, practical helpers and thoughtful lighting for every room.',
    category: 'home',
    keywordTitle: 'Home Finds | The Good Find',
  },
  'outdoor-living': {
    title: 'Outdoor Living',
    headline: 'Create an Outdoor Space You Will Love',
    intro: 'Porch, patio and backyard finds for outdoor lighting, relaxing and entertaining.',
    category: 'outdoor',
    keywordTitle: 'Outdoor Living Finds | The Good Find',
  },
  garden: {
    title: 'Garden',
    headline: 'Make Your Garden More Beautiful and Functional',
    intro: 'Useful garden finds for growing herbs, flowers and vegetables, and for lighting up paths and borders.',
    category: 'garden',
    keywordTitle: 'Garden Finds | The Good Find',
  },
  lifestyle: {
    title: 'Lifestyle',
    headline: 'Clever Finds for Everyday Living',
    intro: 'Everyday products for travel, work and daily routines that are worth having.',
    category: 'lifestyle',
    keywordTitle: 'Lifestyle Finds | The Good Find',
  },
};

const view = document.querySelector<HTMLElement>('#view');
const mainContent = document.querySelector<HTMLElement>('main#top');
const disclosureLine =
  '<div class="callout"><strong>Affiliate disclosure.</strong> As an Amazon Associate I earn from qualifying purchases. Product details, prices and availability are set by Amazon and may change.</div>';
const pageLinks =
  '<div class="page-links"><a href="/home">Home</a><a href="/outdoor-living">Outdoor Living</a><a href="/garden">Garden</a><a href="/lifestyle">Lifestyle</a><a href="/worth-discovering">Worth Discovering</a></div>';
const birdFeeder = products.find(product => product.id === 'bird-feeder');

const journalLabels: Record<string, string> = {
  home: 'Home',
  outdoor: 'Outdoor Living',
  garden: 'Garden',
  lifestyle: 'Lifestyle',
};

function journalLinks(info: PageInfo): string {
  const label = journalLabels[info.category];
  const related = articles.filter(article => article.category === label);
  if (!related.length) return '';
  return (
    '<h2>From the journal</h2><div class="page-links">' +
    related.map(article => '<a href="/blog/' + article.slug + '">' + article.title + '</a>').join('') +
    '<a href="/blog">All articles</a></div>'
  );
}

function categoryPage(info: PageInfo): string {
  const items = products.filter(product => product.category === info.category);
  return (
    '<p class="crumbs"><a href="/#top">The Good Find</a> / ' +
    info.title +
    '</p><h1>' +
    info.headline +
    '</h1><hr class="gold-line" /><p class="lede">' +
    info.intro +
    '</p><div class="page-grid">' +
    items.map(productCard).join('') +
    '</div>' +
    journalLinks(info) +
    disclosureLine +
    pageLinks
  );
}

function worthPage(): string {
  return (
    '<p class="crumbs"><a href="/#top">The Good Find</a> / Worth Discovering</p>' +
    '<h1>Worth Discovering</h1><hr class="gold-line" />' +
    '<p class="lede">Interesting products, clever inventions and unexpected finds worth a closer look.</p>' +
    '<div class="feature"><div><p class="crumbs">Feature 01</p><h2 style="margin-top:0">Meet the Bird Feeder That Identifies Your Visitors</h2>' +
    '<p class="lede">A smart bird feeder with a camera, so you can enjoy watching birds from your kitchen, patio or garden.</p>' +
    '<p><a class="button button-primary" href="/worth-discovering/smart-bird-feeder">Read the feature</a> <a class="button button-primary" href="/blog/smart-bird-feeder-with-camera">Read the buying guide</a></p></div></div>' +
    disclosureLine +
    pageLinks
  );
}

function puzzlePage(): string {
  const shots: Array<[string, string]> = [
    [PUZZLE_IMAGES.context1, 'Cozy Autumn Cabin puzzle, styled view'],
    [PUZZLE_IMAGES.context2, 'Cozy Autumn Cabin puzzle, second styled view'],
    [PUZZLE_IMAGES.back, 'Cozy Autumn Cabin puzzle, back view'],
  ];
  return (
    '<p class="crumbs"><a href="/#top">The Good Find</a> / <a href="/home">Home</a> / Cabin puzzle</p>' +
    '<div class="puzzle-hero"><img src="' + PUZZLE_IMAGES.front + '" alt="Cozy Autumn Cabin 1014-piece puzzle" />' +
    '<div><p class="eyebrow">Our own design</p><h1>Cozy Autumn Cabin Puzzle</h1>' +
    '<p class="lede">Settle into a lakeside cabin scene, with autumn trees framing the water and a warm porch waiting beyond the trail.</p>' +
    '<p class="puzzle-price">' + PUZZLE_PRICE + ' <small>plus shipping</small></p>' +
    '<p><a class="button button-primary" href="' + PUZZLE_URL + '" target="_blank" rel="noopener">Shop the puzzle <span aria-hidden="true">↗</span></a></p>' +
    '<ul><li>1014 pieces, horizontal, 28.50 x 19.02 in</li><li>Full-color sublimated print, glossy laminated finish</li><li>100% chipboard pieces</li><li>Paper box featuring the artwork</li></ul>' +
    '<p class="affiliate-note">This is our own product, sold through our Printify store. It is not an Amazon item.</p></div></div>' +
    '<div class="puzzle-shots">' +
    shots.map(([src, alt]) => '<img src="' + src + '" alt="' + alt + '" loading="lazy" />').join('') +
    '</div>' +
    pageLinks
  );
}

function birdFeederPage(): string {
  const link = birdFeeder
    ? '<p><a class="button button-primary" href="' +
      birdFeeder.url +
      '" target="_blank" rel="noopener noreferrer sponsored nofollow">View on Amazon <span aria-hidden="true">↗</span></a></p><p class="affiliate-note">Affiliate link. As an Amazon Associate I earn from qualifying purchases.</p>'
    : '';
  return (
    '<p class="crumbs"><a href="/#top">The Good Find</a> / <a href="/worth-discovering">Worth Discovering</a> / Smart bird feeder</p>' +
    '<h1>Meet the Bird Feeder That Identifies Your Visitors</h1><hr class="gold-line" />' +
    '<p class="lede">The Birdfy 2 is a smart bird feeder with a built-in camera. The idea is simple: put it where you can see the birds, then enjoy watching them from the kitchen, the patio or the garden.</p>' +
    '<div class="feature"><div><h2 style="margin-top:0">What the Amazon listing says</h2><ul>' +
    '<li>Camera with wide-angle view and automatic video recording</li>' +
    '<li>Connects over 2.4GHz Wi-Fi</li>' +
    '<li>Solar powered, with a 9000mAh battery</li>' +
    '<li>AI bird identification, with lifetime bird ID listed as free</li>' +
    '<li>Two-way audio, free cloud storage and Alexa support</li></ul>' +
    '<p class="affiliate-note">These details come from the seller\'s Amazon listing. We have not tested this product, and features and availability may change, so please check the listing before you buy.</p>' +
    link +
    '</div></div>' +
    '<h2>A little backyard entertainment you did not know you needed</h2>' +
    '<p class="lede">Watching birds is a quiet way to slow down. A camera feeder lets you see who stops by, even from the other side of the window.</p>' +
    disclosureLine +
    pageLinks
  );
}



function setMeta(selector: string, attr: string, value: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    const m = selector.match(/\[(name|property)="([^"]+)"\]/);
    if (m) el.setAttribute(m[1], m[2]);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

function setPageMeta(path: string, title: string, description: string, image: string, type: string): void {
  document.title = title;
  setMeta('meta[name="description"]', 'content', description);
  setMeta('meta[property="og:title"]', 'content', title);
  setMeta('meta[property="og:description"]', 'content', description);
  setMeta('meta[property="og:type"]', 'content', type);
  setMeta('meta[property="og:image"]', 'content', imageUrlFor(image));
  setMeta('meta[property="og:url"]', 'content', pageUrl(path));
  setMeta('meta[name="twitter:title"]', 'content', title);
  setMeta('meta[name="twitter:description"]', 'content', description);
  setMeta('meta[name="twitter:image"]', 'content', imageUrlFor(image));
  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = pageUrl(path);
}

function productByName(name: string): Product | undefined {
  return products.find(product => product.name === name);
}

function blogIndexPage(): string {
  const cards = articles
    .map(
      article =>
        '<a class="blog-card" href="/blog/' +
        article.slug +
        '"><img src="' +
        article.image +
        '" alt="' +
        article.imageAlt +
        '" loading="lazy" /><div class="blog-card-body"><p class="blog-kicker">' +
        article.category +
        ' · ' +
        article.readMinutes +
        ' min read</p><h2>' +
        article.title +
        '</h2><p>' +
        article.description +
        '</p><span class="blog-more">Read the guide →</span></div></a>',
    )
    .join('');
  return (
    '<p class="crumbs"><a href="/#top">The Good Find</a> / Blog</p>' +
    '<h1>The Good Find Journal</h1><hr class="gold-line" />' +
    '<p class="lede">' +
    blogIndexIntro +
    '</p><div class="blog-grid">' +
    cards +
    '</div>' +
    '<p class="follow-cta">Love these ideas? <a href="https://www.pinterest.com/thegoodfind04/" target="_blank" rel="noopener">Follow The Good Find on Pinterest ↗</a> for new boards and Pins.</p>' +
    disclosureLine +
    pageLinks
  );
}

function saveButton(path: string, image: string, description: string): string {
  const href =
    'https://www.pinterest.com/pin/create/button/?url=' +
    encodeURIComponent(pageUrl(path)) +
    '&media=' +
    encodeURIComponent(SITE_URL + image) +
    '&description=' +
    encodeURIComponent(description);
  return (
    '<a class="pin-save" href="' +
    href +
    '" target="_blank" rel="noopener noreferrer" aria-label="Save this image to Pinterest">Save</a>'
  );
}

function articlePage(article: Article): string {
  const sections = article.sections
    .map(
      section =>
        '<h2>' +
        section.heading +
        '</h2>' +
        section.paragraphs.map(text => '<p>' + text + '</p>').join('') +
        (section.list ? '<ul>' + section.list.map(item => '<li>' + item + '</li>').join('') + '</ul>' : ''),
    )
    .join('');
  const cards = article.productNames
    .map(productByName)
    .filter((product): product is Product => Boolean(product))
    .map(productCard)
    .join('');
  const others = articles
    .filter(other => other.slug !== article.slug)
    .map(other => '<a href="/blog/' + other.slug + '">' + other.title + '</a>')
    .join('');
  return (
    '<p class="crumbs"><a href="/#top">The Good Find</a> / <a href="/blog">Blog</a> / ' +
    article.category +
    '</p><article class="article"><h1>' +
    article.title +
    '</h1><p class="article-meta">' +
    article.category +
    ' · ' +
    article.published +
    ' · ' +
    article.readMinutes +
    ' min read</p><hr class="gold-line" />' +
    '<div class="callout callout-top"><strong>Affiliate disclosure.</strong> This page contains affiliate links. As an Amazon Associate I earn from qualifying purchases.</div>' +
    '<figure class="article-figure"><img class="article-image" src="' +
    article.image +
    '" alt="' +
    article.imageAlt +
    '" />' +
    saveButton('blog/' + article.slug, article.image, article.imageAlt + '. ' + article.title + ' | ' + SITE_NAME) +
    '</figure>' +
    '<p class="lede">' +
    article.intro +
    '</p>' +
    sections +
    '<h2>' +
    article.productHeading +
    '</h2><div class="page-grid article-products">' +
    cards +
    '</div></article>' +
    disclosureLine +
    '<h2>More from the journal</h2><div class="page-links">' +
    others +
    '<a href="/blog">All articles</a></div>'
  );
}

function currentPath(): string {
  return window.location.pathname.replace(/^\/+|\/+$/g, '');
}

function route(): void {
  if (!view || !mainContent) return;
  // Old links such as /#/blog/some-slug (every existing Pin) keep working: rewrite them to real paths.
  const legacy = legacyHashToPath(window.location.hash);
  if (legacy !== null) {
    window.history.replaceState(null, '', '/' + legacy);
  }
  const path = currentPath();
  const meta = pageMetaFor(path);
  const article = path.startsWith('blog/') ? articles.find(item => 'blog/' + item.slug === path) : undefined;
  let html = '';
  if (path === '') {
    view.hidden = true;
    mainContent.hidden = false;
    setPageMeta('', DEFAULT_TITLE, DEFAULT_DESCRIPTION, DEFAULT_IMAGE, 'website');
    const target = window.location.hash.length > 1 ? document.getElementById(window.location.hash.slice(1)) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
    return;
  }
  if (path === 'blog') html = blogIndexPage();
  else if (article) html = articlePage(article);
  else if (path === 'worth-discovering') html = worthPage();
  else if (path === 'worth-discovering/smart-bird-feeder') html = birdFeederPage();
  else if (path === 'cabin-puzzle') html = puzzlePage();
  else if (pageInfo[path]) html = categoryPage(pageInfo[path]);
  view.innerHTML = html || '<h1>Page not found</h1><p class="lede">That page does not exist yet.</p>' + pageLinks;
  view.hidden = false;
  mainContent.hidden = true;
  if (meta) setPageMeta(path, meta.title, meta.description, meta.image, meta.type);
  else {
    setPageMeta(path, 'Page not found | ' + SITE_NAME, DEFAULT_DESCRIPTION, DEFAULT_IMAGE, 'website');
    setMeta('meta[name="robots"]', 'content', 'noindex');
  }
  window.scrollTo(0, 0);
}

function navigate(url: URL): void {
  window.history.pushState(null, '', url.pathname + url.search + url.hash);
  route();
}

// Client-side navigation for internal links, so pages are real URLs without full reloads.
document.addEventListener('click', event => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const target = event.target;
  if (!(target instanceof Element)) return;
  const link = target.closest<HTMLAnchorElement>('a[href]');
  if (!link || link.target === '_blank' || link.hasAttribute('download')) return;
  const url = new URL(link.href, window.location.href);
  if (url.origin !== window.location.origin) return;
  // Same page, hash only: let the browser scroll natively.
  if (url.pathname === window.location.pathname && url.hash && url.pathname === '/') return;
  event.preventDefault();
  navigate(url);
});

window.addEventListener('popstate', route);
// A hash change to an old-style "#/..." route (for example typed into the address bar) is rewritten to a real path.
window.addEventListener('hashchange', () => {
  if (legacyHashToPath(window.location.hash) !== null) route();
});
route();
