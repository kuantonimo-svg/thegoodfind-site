import './styles.css';
import './pages.css';
import { blogIndexPage, blogPostPage, findPost } from './blog';

type Category = 'home' | 'outdoor' | 'garden' | 'lifestyle';
type Product = {
  name: string;
  blurb: string;
  category: Category;
  label: string;
  icon: string;
  points: string[];
  url: string;
  keywords: string;
  featured?: boolean;
  id?: string;
  key?: string;
};

const TAG = 'thegoodfin069-20';
const amazonSearch = (query: string) =>
  'https://www.amazon.com/s?k=' + query + '&tag=' + TAG;
const amazonProduct = (asin: string) =>
  'https://www.amazon.com/dp/' + asin + '?tag=' + TAG;

const products: Product[] = [
  {
    name: 'Cosori gooseneck electric kettle',
    blurb: 'A simple upgrade for a slower, more intentional coffee or tea ritual.',
    category: 'home',
    label: 'Home',
    icon: '♨',
    points: ['A considered countertop addition', 'For coffee and tea moments'],
    url: amazonProduct('B07T1CH2HH'),
    key: 'kettle',
    keywords: 'cosori gooseneck electric kettle coffee tea kitchen',
  },
  {
    name: 'LEPOWER LED desk lamp',
    blurb: 'Thoughtful task lighting for a desk, reading nook or quiet corner.',
    category: 'home',
    label: 'Home',
    icon: '✧',
    points: ['Flexible task lighting', 'A simple finishing touch'],
    url: amazonProduct('B0BKT611XR'),
    key: 'desk-lamp',
    keywords: 'lepower led desk lamp reading light home office',
  },
  {
    name: 'A cordless vacuum',
    blurb: 'A practical helper for quick cleanups and everyday resets.',
    category: 'home',
    label: 'Home',
    icon: '⌂',
    points: ['Made for everyday tidying', 'A useful home essential'],
    url: amazonSearch('cordless+stick+vacuum'),
    keywords: 'cordless stick vacuum cleaning tidy floors',
  },
  {
    name: 'Birdfy 2 smart bird feeder with camera',
    blurb: 'Invite a little more nature into the everyday view from your window.',
    category: 'outdoor',
    label: 'Outdoor Living',
    icon: '✿',
    points: ['A smart feeder with a built-in camera', 'A reason to pause and watch'],
    url: amazonProduct('B0DJ6RQRD4'),
    keywords: 'bird feeder backyard garden outdoor birdwatching',
    featured: true,
    id: 'bird-feeder',
    key: 'bird-feeder',
  },
  {
    name: 'Solo Stove Bonfire smokeless fire pit',
    blurb: 'A wood-burning fire pit for evenings on the patio or around the backyard.',
    category: 'outdoor',
    label: 'Outdoor Living',
    icon: '♨',
    points: ['Made for backyard gatherings', 'A cozy focal point outdoors'],
    url: amazonProduct('B0B7BFJ5Y6'),
    key: 'solo-stove',
    keywords: 'solo stove bonfire smokeless fire pit patio backyard wood burning',
  },
  {
    name: 'Solar glass lanterns, 2 pack',
    blurb: 'A warm finishing touch for a porch, patio or outdoor table.',
    category: 'outdoor',
    label: 'Outdoor Living',
    icon: '♧',
    points: ['Adds a welcoming glow', 'Lovely for outdoor gatherings'],
    url: amazonProduct('B07S8NQF5X'),
    key: 'solar-lanterns',
    keywords: 'solar glass lantern outdoor patio porch lighting',
  },
  {
    name: 'DenicMic solar pathway lights, 10 pack',
    blurb: 'A simple way to bring a soft glow to garden paths and borders.',
    category: 'garden',
    label: 'Garden',
    icon: '☼',
    points: ['Designed for outdoor spaces', 'A gentle garden accent'],
    url: amazonProduct('B09W9H1V63'),
    key: 'pathway-lights',
    keywords: 'solar garden pathway lights landscaping yard',
  },
  {
    name: 'Land Guard galvanized raised garden beds, 2 pack',
    blurb: 'Create a dedicated spot for herbs, flowers or seasonal vegetables.',
    category: 'garden',
    label: 'Garden',
    icon: '❀',
    points: ['A defined growing space', 'For flowers, herbs or vegetables'],
    url: amazonProduct('B0GQRTC4RL'),
    key: 'raised-beds',
    keywords: 'raised garden bed galvanized planter vegetable herbs flowers',
  },
  {
    name: 'Heavy-duty garden tool set with handbag',
    blurb: 'A tidy set of hand tools for planting, weeding and everyday garden care.',
    category: 'garden',
    label: 'Garden',
    icon: '✂',
    points: ['Hand tools in one carry bag', 'Handy for beds and planters'],
    url: amazonProduct('B09F9C3KFS'),
    key: 'garden-tools',
    keywords: 'garden tool set hand tools trowel gardening gift',
  },
  {
    name: 'BAGAIL packing cubes, 8 set',
    blurb: 'Bring a little order to a suitcase, weekend bag or carry-on.',
    category: 'lifestyle',
    label: 'Lifestyle',
    icon: '◇',
    points: ['Helps organize travel essentials', 'Useful for trips big and small'],
    url: amazonProduct('B08S35399Y'),
    keywords: 'packing cubes luggage organizer suitcase travel',
  },
  {
    name: 'Owala FreeSip insulated bottle, 32 oz',
    blurb: 'An easy everyday companion for the desk, the gym and the road.',
    category: 'lifestyle',
    label: 'Lifestyle',
    icon: '○',
    points: ['Reusable everyday essential', 'Easy to bring along'],
    url: amazonProduct('B0BZYBSRNF'),
    keywords: 'owala freesip insulated stainless steel water bottle reusable hydration',
  },
  {
    name: 'Govee smart plugs, 4 pack',
    blurb: 'Simple smart plugs for putting lamps and small appliances on a schedule or voice control.',
    category: 'lifestyle',
    label: 'Lifestyle',
    icon: '⚡',
    points: ['Works with Alexa and Google Assistant per the listing', 'An easy smart home starter'],
    url: amazonProduct('B08731J1L4'),
    keywords: 'govee smart plug wifi outlet alexa google home smart home',
  },
  {
    name: 'Wireless headphones',
    blurb: 'A little pocket of focus for commutes, calls and quiet moments.',
    category: 'lifestyle',
    label: 'Lifestyle',
    icon: '♫',
    points: ['Useful for work and travel', 'A little space to focus'],
    url: amazonSearch('wireless+noise+cancelling+headphones'),
    keywords: 'bluetooth noise cancelling headphones audio travel',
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

function productCard(product: Product): string {
  const points = product.points.map(point => '<li>' + point + '</li>').join('');
  return (
    '<article class="product-card"' +
    (product.id ? ' id="' + product.id + '"' : '') +
    '>' +
    '<div class="product-art art-' +
    product.category +
    '"><span class="product-category">' +
    product.label +
    '</span><span class="product-symbol" aria-hidden="true">' +
    product.icon +
    '</span></div>' +
    '<div class="product-content"><p class="product-kicker">THE GOOD FIND EDIT</p><h3>' +
    product.name +
    '</h3><p class="product-description">' +
    product.blurb +
    '</p><ul class="product-points">' +
    points +
    '</ul><a class="product-link" href="' +
    product.url +
    '" target="_blank" rel="noopener noreferrer sponsored nofollow">View on Amazon <span aria-hidden="true">↗</span></a><p class="affiliate-note">Affiliate link. As an Amazon Associate I earn from qualifying purchases.</p></div></article>'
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

  grid.innerHTML = visible.map(productCard).join('');
  empty.hidden = visible.length > 0;
  count.hidden = visible.length === 0;
  count.textContent =
    'Showing ' +
    visible.length +
    ' of ' +
    products.length +
    ' curated finds. Product details and availability are provided by Amazon.';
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
  '<div class="page-links"><a href="#/home">Home</a><a href="#/outdoor-living">Outdoor Living</a><a href="#/garden">Garden</a><a href="#/lifestyle">Lifestyle</a><a href="#/worth-discovering">Worth Discovering</a><a href="#/blog">Guides</a></div>';
const birdFeeder = products.find(product => product.id === 'bird-feeder');

function categoryPage(info: PageInfo): string {
  const items = products.filter(product => product.category === info.category);
  return (
    '<p class="crumbs"><a href="#top">The Good Find</a> / ' +
    info.title +
    '</p><h1>' +
    info.headline +
    '</h1><hr class="gold-line" /><p class="lede">' +
    info.intro +
    '</p><div class="page-grid">' +
    items.map(productCard).join('') +
    '</div>' +
    disclosureLine +
    pageLinks
  );
}

function worthPage(): string {
  return (
    '<p class="crumbs"><a href="#top">The Good Find</a> / Worth Discovering</p>' +
    '<h1>Worth Discovering</h1><hr class="gold-line" />' +
    '<p class="lede">Interesting products, clever inventions and unexpected finds worth a closer look.</p>' +
    '<div class="feature"><div><p class="crumbs">Feature 01</p><h2 style="margin-top:0">Meet the Bird Feeder That Identifies Your Visitors</h2>' +
    '<p class="lede">A smart bird feeder with a camera, so you can enjoy watching birds from your kitchen, patio or garden.</p>' +
    '<p><a class="button button-primary" href="#/worth-discovering/smart-bird-feeder">Read the feature</a></p></div></div>' +
    disclosureLine +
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
    '<p class="crumbs"><a href="#top">The Good Find</a> / <a href="#/worth-discovering">Worth Discovering</a> / Smart bird feeder</p>' +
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

const defaultDescription =
  document.querySelector<HTMLMetaElement>('meta[name="description"]')?.content ?? '';
function setMeta(text: string): void {
  const tag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (tag) tag.content = text;
}

function route(): void {
  if (!view || !mainContent) return;
  const hash = window.location.hash;
  setMeta(defaultDescription);
  if (!hash.startsWith('#/')) {
    view.hidden = true;
    mainContent.hidden = false;
    document.title = 'The Good Find | Thoughtful Finds for Everyday Living';
    if (hash.length > 1) {
      const target = document.getElementById(hash.slice(1));
      if (target) target.scrollIntoView();
    }
    return;
  }
  const path = hash.slice(2).replace(/\/$/, '');
  let html = '';
  let title = 'The Good Find';
  if (path === 'worth-discovering') {
    html = worthPage();
    title = 'Worth Discovering | The Good Find';
  } else if (path === 'worth-discovering/smart-bird-feeder') {
    html = birdFeederPage();
    title = 'Smart Bird Feeder With Camera | The Good Find';
  } else if (path === 'blog') {
    html = blogIndexPage();
    title = 'Guides | The Good Find';
    setMeta('Short, specific buying guides for home, outdoor living, garden and everyday finds, with how we choose and who should skip each product.');
  } else if (path.startsWith('blog/') && findPost(path.slice(5))) {
    const post = findPost(path.slice(5))!;
    html = blogPostPage(post, products);
    title = post.title + ' | The Good Find';
    setMeta(post.metaDescription);
  } else if (pageInfo[path]) {
    html = categoryPage(pageInfo[path]);
    title = pageInfo[path].keywordTitle;
  } else {
    html = '<h1>Page not found</h1><p class="lede">That page does not exist yet.</p>' + pageLinks;
  }
  view.innerHTML = html;
  view.hidden = false;
  mainContent.hidden = true;
  document.title = title;
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
