export type Section = { heading: string; paragraphs: string[]; list?: string[] };

export type Article = {
  slug: string;
  title: string;
  description: string; // meta description, written to read well as a Pinterest pin description
  image: string;
  imageAlt: string;
  category: string;
  published: string;
  readMinutes: number;
  intro: string;
  sections: Section[];
  /** Exact product names from the products list; cards render after the sections. */
  productNames: string[];
  productHeading: string;
};

export const articles: Article[] = [
  {
    slug: 'smart-bird-feeder-with-camera',
    title: 'Meet the Bird Feeder That Identifies Your Visitors',
    description:
      'Thinking about a smart bird feeder with a camera? Here is what to consider before you buy: placement, Wi-Fi, power, and what AI bird identification can and cannot do.',
    image: '/resources/outdoor-farmhouse-porch.webp',
    imageAlt: 'Farmhouse porch with wicker seating and greenery, a good spot to watch backyard birds',
    category: 'Worth Discovering',
    published: 'December 15, 2026',
    readMinutes: 5,
    intro:
      'A smart bird feeder pairs a regular feeder with a camera and an app. The appeal is easy to understand: you can watch who visits from the kitchen, the patio or the sofa, and the app suggests a name for each bird. Before you choose one, a few practical points are worth thinking through.',
    sections: [
      {
        heading: 'What a camera feeder actually does',
        paragraphs: [
          'A camera feeder is a bird feeder with a camera pointed at the perch or tray. When a bird lands, the camera records a clip or photo and sends it to an app on your phone. Many models then try to identify the species with software. Treat the identification as a helpful suggestion rather than a guarantee. Lighting, angle and similar-looking species can all lead to a wrong guess, and a field guide is still a good companion.',
        ],
      },
      {
        heading: 'Where to put it',
        paragraphs: [
          'Placement matters more than any feature on a spec sheet. A few things to weigh:',
        ],
        list: [
          'Wi-Fi reach. Cameras like this need a steady signal, so check how strong your Wi-Fi is at the spot you have in mind. Many models only support 2.4GHz networks, so check the listing.',
          'Sun for solar charging. If a model has a solar panel, it needs regular daylight to keep its battery topped up.',
          'A view you will enjoy. A feeder near a window, patio or garden bench gets watched more than one at the back of the yard.',
          'Cover and safety. Birds tend to feel safer with shrubs or trees nearby, and a feeder set a little away from large windows can reduce window strikes.',
        ],
      },
      {
        heading: 'Features worth comparing',
        paragraphs: [
          'Product pages for camera feeders list many specifications. These are the ones that tend to shape daily use, so compare them on the listing for any model you consider:',
        ],
        list: [
          'How the camera is powered, and whether the battery is rechargeable or solar assisted.',
          'Video quality and field of view, and whether recording starts automatically when a bird arrives.',
          'Whether identification is included for free or sits behind a subscription, and how long cloud storage is kept.',
          'App ratings and ease of setup, and whether it works with the voice assistant you already use.',
          'How easy it is to refill and clean. Feeders need regular cleaning to be good for the birds, so a design that comes apart easily is a plus.',
        ],
      },
      {
        heading: 'A gentle note about the birds',
        paragraphs: [
          'Whatever feeder you choose, clean it regularly, refill it with seed suited to the birds in your area, and keep it out of reach of cats and other predators. Your local wildlife or Audubon-style resources are good places to learn what to feed in each season.',
        ],
      },
      {
        heading: 'Is it worth discovering?',
        paragraphs: [
          'If you enjoy a quiet moment watching birds and like the idea of a record of who visited, a camera feeder is a fun way to bring a little more nature into the day. If you prefer the simple pleasure of a classic feeder and a pair of binoculars, a basic one may suit you better. The Birdfy 2 below is the model we are featuring. We have not tested it, so the details here come from the seller\'s Amazon listing, which you should read before you buy.',
        ],
      },
    ],
    productNames: ['Birdfy 2 smart bird feeder with camera'],
    productHeading: 'The feeder we are featuring',
  },
  {
    slug: 'raised-garden-beds-buying-guide',
    title: 'Raised Garden Beds: What to Look for Before You Buy',
    description:
      'Planning a raised garden bed for herbs, flowers or vegetables? A simple guide to size, depth, materials, sun and soil, plus a galvanized steel option to consider.',
    image: '/resources/garden-firepit.webp',
    imageAlt: 'Garden patio with flower planters, a stone firepit and warm string lights',
    category: 'Garden',
    published: 'December 15, 2026',
    readMinutes: 5,
    intro:
      'A raised bed gives plants a defined home: easier to reach, easier to weed, and tidy to look at. It also lets you choose your own soil instead of working with whatever is in the ground. If you are thinking about adding one this season, these are the questions worth answering first.',
    sections: [
      {
        heading: 'Start with sun and location',
        paragraphs: [
          'Most vegetables and many herbs want about six hours of direct sun a day, while some leafy greens and shade-tolerant flowers will happily take less. Spend a day noting where the light falls in your yard, then choose a spot that is level, close to a water source and easy to walk around. A bed that is convenient is a bed that gets cared for.',
        ],
      },
      {
        heading: 'Choose a size you can reach',
        paragraphs: [
          'A common rule of thumb is to keep a bed narrow enough to reach the middle from either side without stepping in, which keeps the soil loose. Leave room between beds for a wheelbarrow or a kneeling pad. Start smaller than you think you need. A bed you can keep up with beats a large one that gets away from you.',
        ],
      },
      {
        heading: 'Depth, drainage and soil',
        paragraphs: [
          'Depth decides what you can grow comfortably. Shallow beds suit herbs and salad greens, while deeper beds give root vegetables and tomatoes more room. Check the height of any bed you consider and compare it with the plants you have in mind.',
          'Fill the bed with a good quality mix of garden soil and compost rather than plain topsoil, and make sure water can drain from the bottom. Your local extension office can tell you what suits your region.',
        ],
      },
      {
        heading: 'Materials and how they age',
        paragraphs: ['Each common material has trade-offs:'],
        list: [
          'Wood has a natural, farmhouse look, but it can weather and may need replacing over time.',
          'Galvanized steel is a zinc coated metal that does not rot, and it gives a clean, modern farmhouse look. Check the listing for gauge, coating and edge finish, and take care with sharp edges when assembling.',
          'Composite and plastic options are low maintenance, though the look varies by product.',
          'Stone and brick are long lasting and attractive, but they cost more in time and effort.',
        ],
      },
      {
        heading: 'Plan what you will grow',
        paragraphs: [
          'Herbs such as basil, parsley and chives are a gentle place to start, along with salad greens and a few favorite flowers. Pick a handful of plants you will actually use and add more once you see how the bed settles in.',
        ],
      },
    ],
    productNames: ['Land Guard galvanized raised garden beds, 2 pack', 'Heavy-duty garden tool set with handbag'],
    productHeading: 'Garden finds to consider',
  },
  {
    slug: 'cozy-reading-corner-kettle-and-lamp',
    title: 'A Cozy Corner: Small Upgrades for a More Comfortable Home',
    description:
      'Make a favorite corner feel like home. Ideas for warm lighting, a slower morning coffee or tea routine, and two simple finds to consider.',
    image: '/resources/home-farmhouse-living-room.webp',
    imageAlt: 'Warm modern farmhouse living room with natural textures and soft light',
    category: 'Home',
    published: 'December 15, 2026',
    readMinutes: 4,
    intro:
      'A house starts to feel like home through small things: a lamp that makes an evening softer, a cup of tea made the slow way, a chair with good light beside it. You do not need a renovation to get that feeling. Here are a few ideas for making one corner of your home more comfortable.',
    sections: [
      {
        heading: 'Think about light first',
        paragraphs: [
          'Warm light changes a room more than most decor. Overhead light is great for tasks and harsh for relaxing, so layer in a lamp at eye level near the spot where you read, work or unwind.',
          'When choosing a desk or reading lamp, it helps to look for an adjustable arm or head so you can aim the light where you need it, a choice of brightness levels, and a warmer color setting for evenings. Check the listing to see which of these a specific lamp offers.',
        ],
      },
      {
        heading: 'Slow down the morning ritual',
        paragraphs: [
          'A gooseneck kettle has a long, slim spout that lets you pour slowly and steadily, which is the reason coffee and tea fans like them for pour-over brewing. If you only ever make instant drinks, any kettle will do, but if you enjoy the ritual of a pour-over, a gooseneck gives you more control.',
          'Things to compare on the listing include capacity, whether it has temperature settings for tea and coffee, how it holds temperature, and how easy it is to fill and clean.',
        ],
      },
      {
        heading: 'Build the corner around how you live',
        paragraphs: ['A few simple habits make a corner feel intentional:'],
        list: [
          'Pick a spot you already gravitate toward instead of staging one you will not use.',
          'Add one soft texture, like a throw or a cushion, and one natural element, like a plant or a wooden tray.',
          'Keep surfaces clear enough to set down a cup and a book.',
          'Let the lamp do the work in the evening and turn off the overhead light.',
        ],
      },
    ],
    productNames: ['Cosori gooseneck electric kettle', 'LEPOWER LED desk lamp'],
    productHeading: 'Two simple finds to consider',
  },
  {
    slug: 'backyard-evenings-fire-pit-and-lantern-glow',
    title: 'Create a Backyard Evening You Will Want to Linger In',
    description:
      'Ideas for an inviting patio or backyard: warm layered light, a fire pit as the gathering point, and simple ways to make outdoor evenings feel effortless.',
    image: '/resources/outdoor-farmhouse-porch.webp',
    imageAlt: 'Farmhouse porch with wicker seating and greenery, set up for a relaxed evening outdoors',
    category: 'Outdoor Living',
    published: 'December 18, 2026',
    readMinutes: 5,
    intro:
      'The best outdoor spaces are not the most expensive ones. They are the ones people actually want to sit in after dinner. A few thoughtful choices, mostly about light, warmth and where everyone gathers, can turn a plain patio or backyard into somewhere you linger.',
    sections: [
      {
        heading: 'Start with where people will sit',
        paragraphs: [
          'Before buying anything, spend an evening noticing where you naturally end up. Choose one spot, a porch corner, a patch of patio or a bit of lawn, and build around it. A space that has one clear gathering point feels intentional, even with very little in it.',
        ],
      },
      {
        heading: 'Layer your light',
        paragraphs: [
          'Outdoor light works the way indoor light does: several low sources feel better than one bright one. Aim for soft pools of light at different heights, near the table, along the edge of the seating and by the steps.',
        ],
        list: [
          'Lanterns on a table, a step or a shelf add a low, warm glow that flatters people and plants alike.',
          'Solar options need no wiring, but they do need sun during the day, so think about where they will charge.',
          'Keep the brightest light away from where people sit, and use it only for paths and steps.',
          'Check the listing for weather resistance and run time before choosing outdoor lighting.',
        ],
      },
      {
        heading: 'Give the evening a focal point',
        paragraphs: [
          'A fire pit gives people a reason to gather and a reason to stay once the temperature drops. Wood-burning pits such as the Solo Stove Bonfire are designed for backyard use and marketed as smokeless, so read the listing for what that means in practice.',
          'Whatever you choose, follow the manufacturer\'s instructions and your local rules. Place it on a non-flammable surface, well away from the house, fences, low branches and furniture, never leave it unattended, and keep water or a fire extinguisher nearby. Some areas restrict open fires, so check before you light one.',
        ],
      },
      {
        heading: 'Add comfort and a few natural touches',
        paragraphs: ['Small comforts keep guests outside longer:'],
        list: [
          'A basket of throws within reach of the seating.',
          'A weatherproof cushion or two for harder seats.',
          'Potted herbs or greenery near the table, which also smell lovely on a warm night.',
          'A side table or ledge for drinks, so nobody balances a cup on their knee.',
        ],
      },
      {
        heading: 'Keep it simple and use it often',
        paragraphs: [
          'The goal is an outdoor space that is easy to say yes to. When lighting, seating and a gathering point are all ready, a spontaneous evening takes no effort. We have not tested the products below, so the details come from their Amazon listings, which are worth reading before you buy.',
        ],
      },
    ],
    productNames: ['Solo Stove Bonfire smokeless fire pit', 'Solar glass lanterns, 2 pack'],
    productHeading: 'Two finds to consider for your space',
  },
  {
    slug: 'everyday-carry-travel-hydration-smart-home',
    title: 'Everyday Products Worth Having: Small Upgrades That Make Life Easier',
    description:
      'Practical ideas for smoother days: packing cubes for tidier travel, an insulated bottle you will actually carry, and a simple smart plug to start a smarter home.',
    image: '/resources/lifestyle-kitchen-workspace.webp',
    imageAlt: 'Bright kitchen workspace with natural light, a tidy desk and warm wood tones',
    category: 'Lifestyle',
    published: 'December 18, 2026',
    readMinutes: 5,
    intro:
      'Good everyday products tend to be quiet ones. They do not ask for attention; they just remove a little friction from a normal day. Here are three areas where a small, practical change can make routines smoother, and what to look for in each.',
    sections: [
      {
        heading: 'Travel: bring order to the suitcase',
        paragraphs: [
          'Packing cubes are zippered fabric organizers that divide a suitcase into sections, so clothes stay sorted and you are not digging through everything to find one shirt. They are especially handy for weekend bags and carry-ons, where space is tight.',
          'When comparing sets, look at the number and sizes of cubes, the fabric and zippers, and whether they fit the luggage you actually use. A set with a few different sizes is more flexible than several identical ones.',
        ],
      },
      {
        heading: 'Hydration: choose a bottle you will carry',
        paragraphs: [
          'The best water bottle is the one you bring along every day. Insulated bottles keep drinks cold or hot for longer, which is the main reason people choose them over plain ones. Size matters too: a larger bottle means fewer refills, while a smaller one is easier to carry.',
        ],
        list: [
          'Does the lid suit how you drink: sipping, pouring or both?',
          'Will it fit in your car cup holder or bag pocket?',
          'Is it easy to take apart and clean? Lids with several parts need regular washing.',
          'Check the listing for capacity, materials and care instructions.',
        ],
      },
      {
        heading: 'Smart home: start with one smart plug',
        paragraphs: [
          'A smart plug is one of the simplest ways to try a smart home. You plug it into a wall outlet, plug a lamp or small appliance into it, and then control it from an app, a schedule or a voice assistant. A lamp that turns on at dusk is a small change you notice every evening.',
          'Before you buy, check which voice assistants and apps a plug supports, whether it needs 2.4GHz Wi-Fi, and its maximum load, since it is not suited to every appliance. The Govee set below lists a 15A rating and WiFi plus Bluetooth on its Amazon page; confirm the details there.',
        ],
      },
      {
        heading: 'A note on buying less, better',
        paragraphs: [
          'You do not need all of these. Pick the one that solves a problem you really have, whether that is a messy suitcase, a forgotten water bottle or a lamp you keep forgetting to switch off, and start there.',
        ],
      },
    ],
    productNames: [
      'BAGAIL packing cubes, 8 set',
      'Owala FreeSip insulated bottle, 32 oz',
      'Govee Dual Smart Plug, 4 pack',
    ],
    productHeading: 'Finds to consider',
  },
];

export const blogIndexIntro =
  'Ideas, buying guides and honest considerations for the home, garden and everyday life. We link to products we think are worth a look, and we are clear when we have not tested them.';
