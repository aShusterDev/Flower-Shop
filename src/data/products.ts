import { img } from "@/lib/basePath";

export type OccasionSlug =
  | "birthday"
  | "anniversary"
  | "romance"
  | "thank-you"
  | "sympathy"
  | "new-home"
  | "wedding"
  | "holiday";

export type Product = {
  id: number;
  slug: string;
  name: string;
  price: number;
  description: string;
  details: string;
  stems: string[];
  vessel: string;
  image: string;
  category: string;
  occasions: OccasionSlug[];
  fixedSize?: boolean;
  featured?: boolean;
  bestseller?: boolean;
};

export const categories = [
  { name: "All", slug: "all" },
  { name: "Signature Arrangements", slug: "signature" },
  { name: "Fresh Bouquets", slug: "bouquets" },
  { name: "Everyday Collection", slug: "everyday" },
  { name: "Sympathy & Condolences", slug: "sympathy" },
  { name: "Seasonal", slug: "seasonal" },
  { name: "Wedding & Events", slug: "wedding" },
];

// Easily add/hide seasonal occasions (e.g. Valentine's Day, Mother's Day) right here
export const occasions: { name: string; slug: "all" | OccasionSlug }[] = [
  { name: "All Occasions", slug: "all" },
  { name: "Birthday", slug: "birthday" },
  { name: "Anniversary", slug: "anniversary" },
  { name: "Romance", slug: "romance" },
  { name: "Thank You", slug: "thank-you" },
  { name: "New Home", slug: "new-home" },
  { name: "Sympathy", slug: "sympathy" },
  { name: "Wedding", slug: "wedding" },
  { name: "Holiday & Seasonal", slug: "holiday" },
];

export const products: Product[] = [
  {
    id: 1,
    slug: "ruby-romance",
    name: "Ruby Romance",
    price: 115,
    description:
      "Deep crimson roses, chartreuse cymbidium orchids, rust-orange alstroemeria, and white spider chrysanthemums with leatherleaf fern and looped aspidistra in a glossy espresso cube wrapped in festive ribbon.",
    details:
      "A rich, sculptural compact design featuring deep crimson standard roses paired with three chartreuse-green cymbidium orchids, fiery rust-orange alstroemeria, and crisp white chrysanthemums, grounded with leatherleaf fern and a folded dark-green aspidistra leaf.",
    stems: [
      "Deep crimson standard roses",
      "Chartreuse cymbidium orchids",
      "Rust-orange alstroemeria",
      "White decorative chrysanthemums",
      "Looped aspidistra leaf & leatherleaf fern",
    ],
    vessel: "Glossy dark espresso square cube wrapped with red-and-white glitter heart ribbon",
    image: img("/products/ruby-romance.jpg"),
    category: "signature",
    occasions: ["romance", "anniversary", "birthday", "holiday"],
    featured: true,
  },
  {
    id: 2,
    slug: "coral-sunset",
    name: "Coral Sunset",
    price: 105,
    description:
      "Ruffled coral garden roses and deep crimson roses accented with a chartreuse cymbidium orchid, green hypericum berries, and trailing plumosa fern in a matte coral embossed ceramic pot.",
    details:
      "Warm sunset hues come alive with ruffled coral-terracotta garden roses, velvety crimson roses, a focal green cymbidium orchid, and bright green hypericum berry clusters, softened by airy cascading asparagus plumosa fern and leatherleaf greenery.",
    stems: [
      "Ruffled coral-orange garden roses",
      "Deep crimson standard roses",
      "Chartreuse cymbidium orchid",
      "Green hypericum berries",
      "Trailing asparagus plumosa fern & leatherleaf fern",
    ],
    vessel: "Matte peach-coral ceramic cube pot with organic relief texture",
    image: img("/products/coral-sunset.jpg"),
    category: "signature",
    occasions: ["birthday", "anniversary", "thank-you"],
    featured: true,
  },
  {
    id: 3,
    slug: "pure-grace",
    name: "Pure Grace",
    price: 125,
    description:
      "Lush white hydrangea, fragrant white Oriental lilies, ivory roses, white double lisianthus, and blush-edged white tulips with leatherleaf fern in a fluted white ceramic bowl.",
    details:
      "Timeless and generous, this luminous white composition pairs a full creamy hydrangea with white Oriental lilies (open blooms and buds), ivory roses, double white lisianthus, and delicate blush-kissed white tulips.",
    stems: [
      "Creamy-white hydrangea",
      "White Oriental lilies & buds",
      "Ivory standard roses",
      "White double lisianthus & buds",
      "Blush-edged white & creamy tulips",
      "Leatherleaf fern",
    ],
    vessel: "Satin white fluted/pleated round ceramic bowl",
    image: img("/products/pure-grace.jpg"),
    category: "sympathy",
    occasions: ["sympathy", "new-home", "thank-you", "holiday"],
    featured: true,
  },
  {
    id: 4,
    slug: "autumn-glow",
    name: "Autumn Glow",
    price: 105,
    description:
      "Antique dusty-rose roses, white Oriental lilies, cream carnation, yellow and burgundy daisy chrysanthemums, dried bunny tails, and copper-tinted berries in a metallic copper ceramic pumpkin.",
    details:
      "Textural autumn elegance combining antique mauve-rose blooms, fragrant white Oriental lilies, a ruffled cream carnation, dark-eyed golden and deep burgundy daisy mums, fluffy bleached bunny tails (Lagurus), and copper berry accents.",
    stems: [
      "Antique dusty-rose roses",
      "White Oriental lilies & buds",
      "Cream-blush standard carnation",
      "Dark-eyed golden & deep burgundy daisy chrysanthemums",
      "Dried bleached bunny tails (Lagurus)",
      "Metallic copper berries & leatherleaf fern",
    ],
    vessel: "Metallic bronze-copper ribbed ceramic pumpkin container",
    image: img("/products/autumn-glow.jpg"),
    category: "seasonal",
    occasions: ["holiday", "new-home", "thank-you"],
  },
  {
    id: 5,
    slug: "spring-basket",
    name: "Spring Basket",
    price: 95,
    description:
      "Lime-green hydrangea, a blush-pink gerbera daisy, magenta carnations, lavender and yellow daisy chrysanthemums, purple statice, and wispy caspia in a natural woven wicker basket with handle.",
    details:
      "Overflowing with garden color, this woven wicker handle basket blends lush lime-green hydrangea with a blush gerbera focal bloom, rich magenta carnations, lavender and golden daisy mums, purple statice, airy caspia sea lavender, and leatherleaf fern.",
    stems: [
      "Lime-green hydrangea",
      "Blush-pink gerbera daisy",
      "Deep magenta standard carnations",
      "Lavender & bright yellow daisy chrysanthemums",
      "Purple statice & wispy caspia (sea lavender)",
      "Leatherleaf fern",
    ],
    vessel: "Natural woven wicker basket with braided arched handle",
    image: img("/products/spring-basket.jpg"),
    category: "seasonal",
    occasions: ["birthday", "thank-you", "holiday"],
  },
  {
    id: 6,
    slug: "white-gerbera-garden",
    name: "White Gerbera Garden",
    price: 95,
    description:
      "Five architectural white gerbera daisies styled with white alstroemeria, clouds of baby's breath, baby blue eucalyptus, and variegated aspidistra leaves in a low matte silver rectangular dish.",
    details:
      "Clean, sculptural, and serene. Five oversized white gerbera daisies cascade vertically above clustered white alstroemeria and baby's breath, framed by tall variegated green-and-cream aspidistra leaves, baby blue eucalyptus, and leatherleaf fern.",
    stems: [
      "White gerbera daisies",
      "White alstroemeria (Peruvian lilies)",
      "White baby's breath (Gypsophila)",
      "Baby blue eucalyptus",
      "Variegated aspidistra leaves & leatherleaf fern",
    ],
    vessel: "Sleek low rectangular matte silver/pewter dish",
    image: img("/products/white-gerbera-garden.jpg"),
    category: "sympathy",
    occasions: ["sympathy", "new-home"],
  },
  {
    id: 7,
    slug: "rose-ceremony-duo",
    name: "Rose Ceremony Duo",
    price: 185,
    description:
      "A matching pair of two lush round arrangements overflowing with crimson and soft blush roses, airy green lepidium, starry clematis seed heads, and leatherleaf fern in matte black ceremony bowls.",
    details:
      "Designed as a balanced pair for ceremonies, reception tables, or statement gifting, these two generous matte black vessels are packed with dozens of crimson and blush-pink roses accented with airy green lepidium, whimsical clematis seed pods, and radiating leatherleaf fern.",
    stems: [
      "Deep crimson standard roses (abundant across both bowls)",
      "Soft blush-pink standard roses",
      "Airy green lepidium sprays",
      "Silvery-green clematis seed heads",
      "Leatherleaf fern & broad seasonal foliage",
    ],
    vessel: "Matching pair of two round matte black ceremony bowls (2 arrangements included)",
    image: img("/products/rose-ceremony-duo.jpg"),
    category: "wedding",
    occasions: ["wedding", "anniversary", "romance"],
    bestseller: true,
  },
  {
    id: 8,
    slug: "peach-pink-posy",
    name: "Peach & Pink Posy",
    price: 105,
    description:
      "A lush hand-tied garden bouquet of sunset peach-coral dahlias, creamy-white roses, blush spray roses, peach-pink alstroemeria, bright Sweet William, green lepidium, and leatherleaf fern.",
    details:
      "Romantic and abundant, this hand-tied garden bouquet pairs four statement peach-coral dahlias with creamy-white standard roses, soft blush spray roses, peach alstroemeria, a vivid touch of pink Sweet William, airy green lepidium, and fresh fern greenery.",
    stems: [
      "Peach-coral decorative dahlias & bud",
      "Creamy-white standard roses",
      "Soft blush-pink spray roses",
      "Peach-pink alstroemeria",
      "Hot-pink Sweet William (Dianthus)",
      "Green lepidium & leatherleaf fern",
    ],
    vessel: "Hand-tied boutique bouquet (hydration-wrapped, no vase included)",
    image: img("/products/peach-pink-posy.jpg"),
    category: "bouquets",
    occasions: ["birthday", "romance", "thank-you"],
    bestseller: true,
  },
  {
    id: 9,
    slug: "white-serenity",
    name: "White Serenity",
    price: 115,
    description:
      "An elongated low centerpiece of creamy-white roses, silvery-white astrantia, arching white veronica spikes, pale ranunculus buds, sculptural looped lily grass, and Italian ruscus in a sleek trough dish.",
    details:
      "Architectural and serene, this wide dining-table composition unites pristine creamy-white roses, star-like white astrantia, delicate veronica spikes, and pale-green ranunculus buds beneath dramatic sweeping loops of glossy lily grass and dark-green Italian ruscus.",
    stems: [
      "Creamy-white standard roses",
      "White & sage-green astrantia",
      "White veronica spikes",
      "Pale-green ranunculus buds",
      "Sculptural looped lily grass & Italian ruscus",
    ],
    vessel: "Low sleek rectangular silver-white ceramic trough (optional celebration pick available on request)",
    image: img("/products/white-serenity.jpg"),
    category: "signature",
    occasions: ["birthday", "new-home", "anniversary", "sympathy", "holiday"],
  },
  {
    id: 10,
    slug: "ivory-burgundy",
    name: "Ivory & Burgundy",
    price: 130,
    description:
      "Ivory roses, white Oriental lilies, white spider chrysanthemum, white carnations, and alstroemeria contrasted with feathery burgundy astilbe and drumstick allium in a gold-trimmed white ceramic pot.",
    details:
      "High-contrast luxury combining crisp white roses, fragrant Oriental lilies (blooms and buds), a dramatic spider chrysanthemum, ruffled carnations, and white alstroemeria with rich wine-red astilbe plumes, burgundy drumstick allium, looped aspidistra leaves, and leatherleaf fern.",
    stems: [
      "Ivory standard roses",
      "White Oriental lilies & buds",
      "White spider chrysanthemum",
      "White standard carnations & alstroemeria",
      "Deep burgundy astilbe plumes & drumstick allium",
      "Looped aspidistra leaves & leatherleaf fern",
    ],
    vessel: "Glossy white ceramic cylinder pot with metallic gold geometric rim",
    image: img("/products/ivory-burgundy.jpg"),
    category: "signature",
    occasions: ["anniversary", "new-home", "thank-you", "birthday", "holiday"],
    featured: true,
  },
  {
    id: 11,
    slug: "pretty-in-pink",
    name: "Pretty in Pink",
    price: 135,
    description:
      "A matching pair of two white-lined glass cubes filled with blush roses, bubblegum-pink gerbera daisies, lime hydrangea, pink carnations, lavender veronica, white hypericum berries, green button mums, and blush alstroemeria.",
    details:
      "Twice the charm—this coordinated pair of twin arrangements brings joyful pink and fresh green energy to nightstands, mantels, or dining tables, packed with roses, gerbera daisies, hydrangea, carnations, veronica spikes, creamy hypericum berries, and leatherleaf fern.",
    stems: [
      "Soft blush-pink standard roses",
      "Hot-pink gerbera daisies",
      "Lime-green hydrangea",
      "Magenta & blush standard carnations",
      "Lavender-pink veronica spikes",
      "Creamy-white hypericum berries, lime button mums & blush alstroemeria",
      "Leatherleaf fern & salal foliage",
    ],
    vessel: "Matching pair of two thick clear glass cubes with crisp white interiors (2 arrangements included)",
    image: img("/products/pretty-in-pink.jpg"),
    category: "everyday",
    occasions: ["birthday", "thank-you", "new-home"],
  },
  {
    id: 12,
    slug: "harvest-pumpkin",
    name: "Harvest Pumpkin",
    price: 110,
    description:
      "Sunset peach-gold dahlias, velvety crimson plumed celosia, yellow roses, a pale lime carnation, and burgundy, rust, and golden daisy chrysanthemums in a matte orange ceramic pumpkin.",
    details:
      "Rich harvest warmth arranged inside a sculpted ceramic pumpkin keepsake, pairing oversized peach-gold dahlias and buds with fiery burgundy celosia plumes, sunny yellow roses, lime carnation, multi-tonal autumn daisy mums, and leatherleaf fern.",
    stems: [
      "Sunset peach-gold decorative dahlias & green buds",
      "Crimson-burgundy plumed celosia",
      "Yellow standard roses",
      "Pale lime-green standard carnation",
      "Burgundy, terracotta, bicolor & golden daisy chrysanthemums",
      "Leatherleaf fern",
    ],
    vessel: "Matte harvest-orange ribbed ceramic pumpkin container",
    image: img("/products/harvest-pumpkin.jpg"),
    category: "seasonal",
    occasions: ["holiday", "thank-you", "new-home"],
  },
  {
    id: 13,
    slug: "peaceful-bloom",
    name: "Peaceful Bloom",
    price: 105,
    description:
      "Five dark-eyed white gerbera daisies, white alstroemeria, baby's breath, baby blue eucalyptus, variegated aspidistra, and two woody dried Banksia pods in a sleek low black vessel.",
    details:
      "Architectural and contemplative, pairing five bold dark-centered white gerbera daisies with abundant ivory alstroemeria and airy baby's breath, accented by two sculptural woody Banksia pods, baby blue eucalyptus, variegated tropical leaves, and leatherleaf fern.",
    stems: [
      "Dark-eyed white gerbera daisies",
      "White-ivory alstroemeria",
      "White baby's breath (Gypsophila)",
      "Two natural dried woody Banksia pods",
      "Baby blue eucalyptus, variegated aspidistra & leatherleaf fern",
    ],
    vessel: "Sleek low matte black container",
    image: img("/products/peaceful-bloom.jpg"),
    category: "sympathy",
    occasions: ["sympathy", "new-home"],
  },
  {
    id: 14,
    slug: "classic-bridal",
    name: "Classic Bridal Bouquet",
    price: 145,
    description:
      "A timeless hand-tied bridal dome of creamy-ivory roses accented with crystal center pins and clouds of white baby's breath, finished with ivory satin stem wrap and pearl corset pins.",
    details:
      "Crafted with classic bridal precision: creamy-ivory standard roses accented with sparkling crystal bouquet pins nestled inside the petals, surrounded by ethereal white baby's breath and finished with a tailored ivory satin ribbon wrap secured with pearl-headed pins.",
    stems: [
      "Creamy-ivory standard roses",
      "Abundant white baby's breath (Gypsophila)",
    ],
    vessel: "Hand-tied bridal stem wrap in ivory satin ribbon with pearl corset pins & crystal rose pins",
    image: img("/products/classic-bridal.jpg"),
    category: "wedding",
    occasions: ["wedding", "romance"],
    bestseller: true,
  },
  {
    id: 15,
    slug: "grand-garden-vase",
    name: "Grand Garden Vase",
    price: 145,
    description:
      "A tall statement arrangement of lime-green hydrangea, blush-peach roses, purple statice, peach and white alstroemeria, white veronica, baby blue eucalyptus, and leatherleaf fern in a glass-and-silver pedestal vase.",
    details:
      "Designed for grand entryways and milestone celebrations, rising tall with chartreuse hydrangea, blush-peach roses, vibrant purple statice, dual-toned alstroemeria, arching white veronica spikes, baby blue eucalyptus, and lush arching greenery.",
    stems: [
      "Lime-green hydrangea",
      "Blush-peach standard roses",
      "Purple statice (Limonium)",
      "Peach-coral & white alstroemeria",
      "White veronica spikes",
      "Baby blue eucalyptus, arching glossy leaves & leatherleaf fern",
    ],
    vessel: "Clear glass bowl vase on a fluted metallic silver pedestal foot",
    image: img("/products/grand-garden-vase.jpg"),
    category: "signature",
    occasions: ["anniversary", "new-home", "birthday", "holiday"],
  },
  {
    id: 16,
    slug: "ranunculus-blush",
    name: "Ranunculus Blush",
    price: 85,
    description:
      "Soft blush-pink and deep berry-magenta ranunculus with creamy ranunculus buds, lime-green hypericum berries, fuzzy Green Trick dianthus, and leatherleaf fern in a matte gold ceramic pot.",
    details:
      "A jewel-box seasonal piece celebrating the delicate layered petals of specialty ranunculus in blush and plum-magenta, playful closed buds popping above, bright green hypericum clusters, and textural Green Trick dianthus.",
    stems: [
      "Blush-pink & deep berry-magenta ranunculus",
      "Creamy-white & sculptural green ranunculus buds",
      "Lime-green hypericum berries",
      "Green Trick dianthus",
      "Leatherleaf fern",
    ],
    vessel: "Small round matte warm-gold ceramic cylinder pot",
    image: img("/products/ranunculus-blush.jpg"),
    category: "everyday",
    occasions: ["birthday", "thank-you", "romance"],
  },
  {
    id: 17,
    slug: "thanksgiving-centerpiece",
    name: "Thanksgiving Centerpiece",
    price: 130,
    description:
      "Pink-and-white Oriental lilies, warm peach roses, burnt-orange chrysanthemum, golden billy balls, an exotic scarlet-red Banksia, and seeded eucalyptus with harvest accents in a copper ceramic pumpkin.",
    details:
      "A show-stopping autumn table centerpiece combining fragrant pink-and-white Oriental lilies, peach roses, golden billy balls (Craspedia), a striking exotic red Banksia cone, seeded eucalyptus, leatherleaf fern, natural pinecone, autumn leaves, and miniature harvest accents.",
    stems: [
      "Pink-and-white Oriental lilies & bud",
      "Warm apricot-peach standard roses",
      "Burnt-orange daisy chrysanthemum",
      "Golden billy balls (Craspedia)",
      "Exotic scarlet-red & silver Banksia",
      "Seeded eucalyptus & leatherleaf fern",
    ],
    vessel: "Matte metallic copper ceramic pumpkin with autumn maple leaves, natural pinecone & miniature harvest apple/pumpkin accents",
    image: img("/products/thanksgiving-centerpiece.jpg"),
    category: "seasonal",
    occasions: ["holiday", "thank-you", "new-home"],
  },
  {
    id: 18,
    slug: "blush-rose-bouquet",
    name: "Blush Rose Bouquet",
    price: 110,
    description:
      "An abundant hand-tied bouquet of 15+ pink, blush, warm peach, and creamy-white roses accented with feathery clematis seed pods, dual eucalyptus, and Italian ruscus in botanical-print wrap.",
    details:
      "Soft, generous, and effortlessly romantic: over a dozen and a half multi-tonal roses in blush, rose-pink, peach, and cream paired with whimsical starburst clematis seed pods, baby blue and silver dollar eucalyptus, and glossy Italian ruscus.",
    stems: [
      "Pink, blush, warm peach & creamy-white standard roses (15+ stems)",
      "Feathery clematis seed pods",
      "Baby blue & silver dollar eucalyptus",
      "Glossy Italian ruscus",
    ],
    vessel: "Hand-tied bouquet wrapped in vintage cream botanical-print boutique paper",
    image: img("/products/blush-rose-bouquet.jpg"),
    category: "bouquets",
    occasions: ["romance", "anniversary", "birthday"],
    featured: true,
  },
  {
    id: 19,
    slug: "christmas-cottage",
    name: "Christmas Cottage",
    price: 135,
    description:
      "A festive table centerpiece with a red ceramic snowy-roof cottage luminary, velvety red roses, peppermint-striped and lime carnations, green hypericum, fresh pine, cedar, fir, magnolia leaves, cotton bolls, cinnamon sticks, ornaments, and a red cardinal.",
    details:
      "Handcrafted holiday warmth centered around a keepsake red ceramic cottage luminary with cutout windows, surrounded by fresh winter evergreens (pine, western red cedar, fir), cinnamon-backed magnolia leaves, red roses, striped and green carnations, natural cotton, cinnamon sticks, pinecones, metallic ornaments, mini glitter parcels, and a perched cardinal.",
    stems: [
      "Deep velvety red roses",
      "Peppermint-striped & lime-green carnations",
      "Lime-green hypericum berries",
      "Fresh white pine, western red cedar & fir",
      "Cinnamon-backed magnolia leaves",
      "Natural dried cotton bolls, cinnamon sticks & pinecone",
    ],
    vessel: "Elongated holiday centerpiece with keepsake red ceramic cottage luminary, red ornaments, red cardinal bird, snowflake & mini gift box trims",
    image: img("/products/christmas-cottage.jpg"),
    category: "seasonal",
    occasions: ["holiday", "new-home"],
  },
  {
    id: 20,
    slug: "lady-face-vase",
    name: "Lady Face Vase",
    price: 135,
    description:
      "Sculptural white hydrangeas, crisp white roses, white lisianthus, arching white veronica spikes, white and lime hypericum berries, and Italian ruscus crowning a matte white ceramic face vase with red lips.",
    details:
      "Where gallery sculpture meets floristry: two lush white hydrangeas crown a textured matte white ceramic lady face vessel finished with bold crimson lips, sweeping asymmetrically with white roses, delicate lisianthus buds, veronica spikes, and dual-toned hypericum berries.",
    stems: [
      "Lush white hydrangeas",
      "Crisp white standard roses",
      "White lisianthus blooms & buds",
      "White veronica spikes",
      "Creamy-white & lime-green hypericum berries",
      "Glossy Italian ruscus",
    ],
    vessel: "Sculptural matte white textured ceramic lady face vase with glossy crimson-red lips",
    image: img("/products/lady-face-vase.jpg"),
    category: "signature",
    occasions: ["birthday", "new-home", "anniversary"],
    bestseller: true,
  },
  {
    id: 21,
    slug: "citrus-burst",
    name: "Citrus Burst",
    price: 85,
    description:
      "Tangerine-orange roses, a vibrant coral-red gerbera daisy, lime-green carnations, streaked orange alstroemeria, green hypericum berries, and leatherleaf fern in a sleek black-lined glass cube.",
    details:
      "Bright, energetic, and compact—warm tangerine roses, a bold dark-centered coral gerbera daisy, and streaked orange alstroemeria pop against zesty lime carnations, green hypericum berries, and sleek dark glass.",
    stems: [
      "Tangerine-orange standard roses",
      "Coral-red dark-eyed gerbera daisy",
      "Lime-green carnations",
      "Orange-and-yellow streaked alstroemeria",
      "Lime-green hypericum berries & leatherleaf fern",
    ],
    vessel: "Square clear glass cube vase with sleek black interior",
    image: img("/products/citrus-burst.jpg"),
    category: "everyday",
    occasions: ["birthday", "thank-you"],
  },
  {
    id: 22,
    slug: "spring-anemone",
    name: "Spring Anemone",
    price: 90,
    description:
      "A dark-centered soft pink anemone, layered pink ranunculus and buds, creamy-blush roses, peach-pink alstroemeria, purple statice, and leatherleaf fern in a blush vintage floral ceramic pot.",
    details:
      "Romantic cottage-garden artistry highlighting a velvet-centered pink anemone alongside ruffled pink ranunculus and sculptural buds, creamy-blush roses, peach alstroemeria, and vibrant purple statice.",
    stems: [
      "Soft pink anemone with dark navy-black center",
      "Soft pink ranunculus & green buds",
      "Creamy-blush standard roses",
      "Peach-pink alstroemeria",
      "Purple statice & leatherleaf fern",
    ],
    vessel: "Round blush-pink ceramic pot with painterly vintage rose motif",
    image: img("/products/spring-anemone.jpg"),
    category: "everyday",
    occasions: ["birthday", "thank-you", "romance"],
  },
  {
    id: 23,
    slug: "butterfly-rose-box",
    name: "Butterfly Rose Box",
    price: 145,
    description:
      "A lush pavé dome of 24+ champagne-blush, pastel pink, warm peach, and berry-edged mauve roses in a blush luxury hat box with pearl-beaded tassel and two filigree metallic gold butterflies.",
    details:
      "Inspired by luxury European floral hat boxes, this abundant rose-only pavé dome features over two dozen curated roses in creamy blush, baby pink, peach, and dramatic magenta-edged mauve, crowned with two intricate laser-cut gold 3D butterflies.",
    stems: [
      "Champagne-blush roses with pale-green guard petals",
      "Bi-color lavender-mauve & berry-edged roses",
      "Pastel baby-pink & warm peach roses (24+ stems total)",
    ],
    vessel: "Matte blush-pink luxury hat box with braided cord, pearl-beaded pink tassel & two gold filigree 3D butterflies",
    image: img("/products/butterfly-rose-box.jpg"),
    category: "everyday",
    occasions: ["birthday", "romance", "anniversary"],
    bestseller: true,
  },
  {
    id: 24,
    slug: "green-orchid-luxe",
    name: "Green Orchid Luxe",
    price: 150,
    description:
      "Two chartreuse cymbidium orchids, white Oriental lilies, white roses, plush white disbud chrysanthemum, burgundy and white astilbe, dark Sweet William, and looped variegated foliage in a gold-rimmed white ceramic pot.",
    details:
      "One of Nadya's signature luxury pieces: two dramatic lime-green cymbidium orchids anchor crisp white Oriental lilies, white roses, a plush disbud chrysanthemum, white carnation, sweeping wine-red and cream astilbe plumes, velvety plum Sweet William, and sculptural folded variegated foliage.",
    stems: [
      "Two large chartreuse cymbidium orchids",
      "White Oriental lilies & unopened buds",
      "White standard roses & white carnation",
      "Plush white disbud chrysanthemum",
      "Deep burgundy & creamy-white astilbe plumes",
      "Plum-burgundy Sweet William (Dianthus)",
      "Looped variegated foliage, Italian ruscus & leatherleaf fern",
    ],
    vessel: "Glossy white ceramic pot with metallic gold geometric rim band",
    image: img("/products/green-orchid-luxe.jpg"),
    category: "signature",
    occasions: ["anniversary", "new-home", "thank-you", "holiday"],
  },
  {
    id: 25,
    slug: "white-serenity-basket",
    name: "White Serenity Basket",
    price: 115,
    description:
      "Ivory roses, dark-eyed white gerbera daisies, white carnations, white veronica spikes, and baby's breath beneath a dramatic overhead living arch of Italian ruscus in a natural woven wood basket.",
    details:
      "A graceful, memorable sympathy tribute or serene gift featuring crisp white roses, bold dark-centered white gerberas, soft carnations, arching veronica, and baby's breath framed under a tall hand-woven halo of glossy Italian ruscus greenery.",
    stems: [
      "Creamy-ivory standard roses",
      "Dark-eyed white gerbera daisies",
      "Fluffy white carnations",
      "White veronica spikes",
      "White baby's breath (Gypsophila)",
      "Overhead living Italian ruscus greenery arch & leatherleaf fern",
    ],
    vessel: "Natural pale woven wood-splint basket",
    image: img("/products/white-serenity-basket.jpg"),
    category: "sympathy",
    occasions: ["sympathy"],
  },
  {
    id: 26,
    slug: "exotic-orchid-vase",
    name: "Exotic Orchid Vase",
    price: 145,
    description:
      "A dramatic burgundy cymbidium orchid, deep wine calla lilies, white lilies, velvety red and cream roses, flame orange-yellow tulips, red-orange alstroemeria, and eucalyptus in a ruby hobnail glass vase.",
    details:
      "Rich, bold, and theatrical—pairing a focal plum-burgundy cymbidium orchid with sleek wine-colored calla lilies, fragrant white lilies and plump buds, crimson and ivory roses, flame bi-color tulips, fiery alstroemeria, dual eucalyptus, and leatherleaf fern.",
    stems: [
      "Deep burgundy cymbidium orchid",
      "Deep wine-purple calla lilies",
      "White lilies & plump buds",
      "Deep red & creamy-white standard roses",
      "Flame orange-and-yellow tulips",
      "Terracotta-red alstroemeria",
      "Baby blue & silver dollar eucalyptus, ruscus & leatherleaf fern",
    ],
    vessel: "Deep ruby-red hobnail (studded) textured glass vase",
    image: img("/products/exotic-orchid-vase.jpg"),
    category: "signature",
    occasions: ["anniversary", "romance", "birthday", "holiday"],
  },
  {
    id: 27,
    slug: "angels-breath",
    name: "Angel's Breath",
    price: 115,
    description:
      "A tightly domed hand-tied bouquet of creamy-white roses accented with faceted crystal pins in each bloom, woven delicately with clouds of white baby's breath.",
    details:
      "Pure symmetry and understated sparkle. Creamy-white standard roses—each finished with a faceted clear crystal pin at the center—nestle seamlessly in a misty halo of fresh white baby's breath. Ideal for weddings, bridal portraits, or heartfelt tributes.",
    stems: [
      "Creamy-white standard roses (9–10+ blooms)",
      "Abundant white baby's breath (Gypsophila)",
    ],
    vessel: "Hand-tied presentation dome accented with clear crystal bouquet pins",
    image: img("/products/angels-breath.jpg"),
    category: "wedding",
    occasions: ["wedding", "sympathy"],
  },
  {
    id: 28,
    slug: "corsage-boutonniere",
    name: "Corsage & Boutonniere Set",
    price: 65,
    description:
      "A coordinated wrist corsage and boutonniere crafted with creamy-white standard and spray roses, baby's breath, glossy Italian ruscus, pearl-and-crystal wire sprays, and sheer royal-blue organza ribbon.",
    details:
      "Custom formal florals tailored for weddings, proms, and galas. Includes a comfortable wrist corsage with white standard and spray roses, pearl-and-crystal beaded accents, and flowing royal-blue sheer organza bow, paired with a matching white rose boutonniere and pearl pin.",
    stems: [
      "Creamy-white standard roses",
      "Creamy-white spray roses",
      "White baby's breath (Gypsophila)",
      "Glossy Italian ruscus leaves",
    ],
    vessel: "Matching 2-piece formal set with sheer royal-blue organza ribbon, pearl/crystal sprays & pearl boutonniere pin",
    image: img("/products/corsage-boutonniere.jpg"),
    category: "wedding",
    occasions: ["wedding"],
    fixedSize: true,
  },
  {
    id: 29,
    slug: "blue-horizon",
    name: "Blue Horizon",
    price: 105,
    description:
      "A chartreuse cymbidium orchid, blue hydrangea, royal-blue and crisp white roses, sky-blue tweedia, white veronica, white daisy and disbud chrysanthemums, and leatherleaf fern in a black glass cube.",
    details:
      "Cool, crisp, and striking—blending rare royal-blue roses, soft blue hydrangea, and powdery sky-blue tweedia star blooms with a chartreuse cymbidium orchid, white roses, veronica spikes, and white chrysanthemums.",
    stems: [
      "Chartreuse-green cymbidium orchid",
      "Blue hydrangea",
      "Royal-blue tinted & crisp white standard roses",
      "Sky-blue tweedia (Tweedia caerulea)",
      "White veronica spikes",
      "White daisy pompon & disbud chrysanthemums",
      "Leatherleaf fern",
    ],
    vessel: "Glossy black glass cube vase",
    image: img("/products/blue-horizon.jpg"),
    category: "everyday",
    occasions: ["birthday", "thank-you", "new-home"],
  },
  {
    id: 30,
    slug: "orchid-twins",
    name: "Orchid Twins",
    price: 185,
    description:
      "A matching pair of two geometric ceramic pots in dusty mauve and pale lavender, arranged with four mauve-pink cymbidium orchids, blush and peach roses, pink and white ranunculus, soft carnations, Green Trick dianthus, and Italian ruscus.",
    details:
      "Designed to flank a console, entryway, or mantel in effortless harmony. Each faceted ceramic pot holds two mauve-pink cymbidium orchid blooms paired with antique blush and garden roses, cupped ranunculus and buds, soft pink carnations, fuzzy Green Trick dianthus, Italian ruscus, and leatherleaf fern.",
    stems: [
      "Dusty mauve-pink cymbidium orchids (4 blooms across the pair)",
      "Antique blush & peach-blush garden roses",
      "Light pink & white ranunculus with buds",
      "Soft pink carnations",
      "Green Trick dianthus",
      "Trailing Italian ruscus & leatherleaf fern",
    ],
    vessel: "Matching pair of two hexagon-faceted ceramic pots in dusty mauve and soft lavender (2 arrangements included)",
    image: img("/products/orchid-twins.jpg"),
    category: "signature",
    occasions: ["anniversary", "new-home", "wedding"],
  },
  {
    id: 31,
    slug: "wildflower-garden",
    name: "Wildflower Garden",
    price: 110,
    description:
      "A free-spirited hand-tied bouquet of tangerine-coral ranunculus, sky-blue nigella, purple clematis, creamy-white roses, coral-peach alstroemeria, lavender statice, and silver dollar & seeded eucalyptus.",
    details:
      "Airy, artistic, and meadow-inspired, uniting layered tangerine and peach ranunculus with ethereal sky-blue nigella (love-in-a-mist), veined lavender-purple clematis, creamy roses, coral alstroemeria, papery purple statice, and dual eucalyptus.",
    stems: [
      "Tangerine-orange & peach-coral ranunculus",
      "Sky-blue nigella (love-in-a-mist)",
      "Lavender-purple clematis blooms & buds",
      "Creamy-white roses",
      "Coral-peach alstroemeria",
      "Lavender statice",
      "Silver dollar & seeded eucalyptus",
    ],
    vessel: "Loose hand-tied natural garden bouquet (hydration-wrapped, no vase included)",
    image: img("/products/wildflower-garden.jpg"),
    category: "bouquets",
    occasions: ["birthday", "thank-you", "new-home"],
  },
  {
    id: 32,
    slug: "elegant-white-roses",
    name: "Elegant White Roses",
    price: 85,
    description:
      "Five creamy-white roses arranged vertically with baby blue eucalyptus, a sculpted looped variegated aspidistra leaf, feathery plumosa fern, and natural twigs in a grey-and-white damask ceramic cube.",
    details:
      "Minimalist modern restraint inspired by Japanese ikebana balance: five pristine white roses rise in a poised vertical silhouette framed by baby blue eucalyptus, fine natural accent twigs, feathery plumosa fern, leatherleaf fern, and a bold looped variegated leaf at the base.",
    stems: [
      "Five creamy-white standard roses",
      "Baby blue eucalyptus",
      "Sculptural looped variegated aspidistra leaf",
      "Feathery plumosa fern & leatherleaf fern",
      "Natural dark-brown accent twigs",
    ],
    vessel: "Square white ceramic cube pot with grey damask relief pattern",
    image: img("/products/elegant-white-roses.jpg"),
    category: "sympathy",
    occasions: ["sympathy", "thank-you", "new-home"],
  },
  {
    id: 33,
    slug: "dahlia-dream",
    name: "Dahlia Dream",
    price: 115,
    description:
      "A lush wrapped bouquet of blush-white dahlias and green buds, antique-pink standard roses, coral-pink spray roses, abundant white-and-sage astrantia, magenta Sweet William, and leatherleaf fern in blush floral mesh.",
    details:
      "Soft, textural, and romantic—showcasing large blush-white decorative dahlias alongside dusty-pink roses, vibrant coral spray roses, star-like white astrantia clusters, rich magenta Sweet William, and fresh fern wrapped in layered blush spun-fiber floral mesh.",
    stems: [
      "Blush-white decorative dahlias & fresh green buds",
      "Dusty blush-pink standard roses",
      "Coral-pink spray roses",
      "White & sage-green astrantia",
      "Magenta Sweet William (Dianthus)",
      "Leatherleaf fern",
    ],
    vessel: "Hand-tied presentation bouquet in layered blush spun-fiber mesh floral wrap",
    image: img("/products/dahlia-dream.jpg"),
    category: "bouquets",
    occasions: ["birthday", "romance", "anniversary"],
  },
  {
    id: 34,
    slug: "orchid-elegance",
    name: "Orchid Elegance",
    price: 135,
    description:
      "Two blush-pink cymbidium orchids paired with white hydrangea, creamy-white roses, white lisianthus, dark-centered blush waxflower, white veronica, Green Trick dianthus, and looped variegated leaves in a blush ceramic pot.",
    details:
      "Refined, airy, and distinctly feminine: two blush-pink cymbidium orchids float above soft white hydrangea, ivory roses, trailing white lisianthus buds, delicate blush waxflower, arching veronica spikes, fuzzy Green Trick dianthus, and sculpted foliage.",
    stems: [
      "Two soft blush-pink cymbidium orchids",
      "White hydrangea",
      "Creamy-white standard roses",
      "White lisianthus blooms & cascading buds",
      "Blush-white waxflower (Chamelaucium)",
      "White veronica spikes & Green Trick dianthus",
      "Looped variegated foliage & leatherleaf fern",
    ],
    vessel: "Round blush-pink ceramic pot with white studio accent",
    image: img("/products/orchid-elegance.jpg"),
    category: "signature",
    occasions: ["anniversary", "birthday", "new-home", "thank-you"],
  },
  {
    id: 35,
    slug: "daisy-garden-box",
    name: "Daisy Garden Box",
    price: 95,
    description:
      "Three dark-eyed white gerbera daisies, a large white disbud chrysanthemum, abundant white daisy pompon mums, pale lime carnations, upright green lepidium, and leatherleaf fern in a whitewashed wooden box.",
    details:
      "Crisp, natural, and uplifting—a rectangular whitewashed rustic wood planter brimming with three oversized dark-centered white gerberas, a focal football chrysanthemum, cheerful white daisy mums, subtle lime carnations, and airy upright green lepidium.",
    stems: [
      "Three dark-eyed white gerbera daisies",
      "Large white disbud chrysanthemum",
      "White daisy pompon chrysanthemums",
      "Pale lime-green carnations",
      "Airy upright green lepidium & leatherleaf fern",
    ],
    vessel: "Rectangular rustic whitewashed natural wooden planter box",
    image: img("/products/daisy-garden-box.jpg"),
    category: "sympathy",
    occasions: ["sympathy", "new-home", "thank-you"],
  },
  {
    id: 36,
    slug: "vibrant-garden",
    name: "Vibrant Garden",
    price: 115,
    description:
      "A lemon-yellow cymbidium orchid, lime hydrangea, hot-pink gerbera daisies, purple double lisianthus, bi-color lavender and hot-pink roses, green hypericum berries, white veronica, and flowering spirea twigs in a white faceted pot.",
    details:
      "Joyful, densely layered botanical color combining an exotic yellow cymbidium orchid, chartreuse hydrangea, bold hot-pink gerberas, ruffled royal-purple double lisianthus, magenta-edged lavender roses, green hypericum berries, arching white veronica, and delicate bridal-wreath spirea branches.",
    stems: [
      "Bright lemon-yellow cymbidium orchid",
      "Lime-green hydrangea",
      "Hot-pink dark-eyed gerbera daisies",
      "Deep royal-purple double lisianthus",
      "Bi-color lavender-pink & hot-pink roses",
      "Green hypericum berries & white veronica spikes",
      "White-flowering spirea twigs & leatherleaf fern",
    ],
    vessel: "Round white diamond-faceted ceramic pot",
    image: img("/products/vibrant-garden.jpg"),
    category: "everyday",
    occasions: ["birthday", "thank-you"],
  },
  {
    id: 37,
    slug: "pastel-bliss",
    name: "Pastel Bliss",
    price: 80,
    description:
      "Blush-pink roses, warm peach spray roses, a burgundy-edged blush picotee carnation, lavender and white daisy chrysanthemums, mauve-tinted astrantia, and leatherleaf fern in a white honeycomb-textured ceramic pot.",
    details:
      "Sweet, compact, and soothing—pairing creamy blush roses and dainty peach spray roses with a striking burgundy-edged picotee carnation, soft lavender and white daisy mums, and airy purple-tinted astrantia stars.",
    stems: [
      "Blush-pink standard roses",
      "Peach-coral spray roses",
      "Blush-pink burgundy-edged picotee carnation",
      "Lavender-pink & white daisy chrysanthemums",
      "Mauve-tinted astrantia",
      "Leatherleaf fern",
    ],
    vessel: "Round white dimpled/honeycomb-textured ceramic pot",
    image: img("/products/pastel-bliss.jpg"),
    category: "everyday",
    occasions: ["birthday", "thank-you", "new-home"],
  },
  {
    id: 38,
    slug: "rose-lily-romance",
    name: "Rose & Lily Romance",
    price: 110,
    description:
      "Fragrant pink Oriental lilies, bi-color cream-and-pink roses, hot-pink spray roses, cream-and-blush alstroemeria, natural pussy willow branches, and leatherleaf fern in a clear glass gathering vase.",
    details:
      "Classic romance elevated with sculptural texture: large fragrant pink Oriental lilies and striped buds mingle with bi-color pink standard roses, vibrant magenta spray roses, delicate blush alstroemeria, and tall fuzzy silver-white pussy willow branches.",
    stems: [
      "Fragrant pink Oriental lilies & buds",
      "Bi-color cream-and-hot-pink standard roses",
      "Hot-pink spray roses",
      "Creamy-white & blush-striped alstroemeria",
      "Natural pussy willow branches (Salix)",
      "Lily foliage & leatherleaf fern",
    ],
    vessel: "Clear glass curved tulip/gathering vase",
    image: img("/products/rose-lily-romance.jpg"),
    category: "bouquets",
    occasions: ["romance", "anniversary", "birthday"],
  },
  {
    id: 39,
    slug: "rainbow-rose-mix",
    name: "Rainbow Rose Mix",
    price: 135,
    description:
      "Lush baby-pink peonies and bud, lime-green hydrangea, and multi-tonal standard and spray roses in velvet burgundy, magenta-edged lavender, blush, and warm peach with glossy Italian ruscus in a clear glass bowl.",
    details:
      "An opulent botanical jewel box anchored by coveted baby-pink peonies and fresh chartreuse hydrangea, interwoven with velvety burgundy, lavender, blush, and warm apricot standard and spray roses framed by dark-green Italian ruscus.",
    stems: [
      "Soft baby-pink peonies & unopened bud",
      "Lime-green hydrangea",
      "Deep velvet burgundy standard & spray roses",
      "Bi-color lavender & magenta-edged roses",
      "Blush-pink & warm peach standard & spray roses",
      "Glossy Italian ruscus",
    ],
    vessel: "Low clear glass round bubble bowl vase",
    image: img("/products/rainbow-rose-mix.jpg"),
    category: "everyday",
    occasions: ["birthday", "anniversary", "romance"],
    bestseller: true,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  if (category === "all") return products;
  return products.filter((p) => p.category === category);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getBestsellers(): Product[] {
  return products.filter((p) => p.bestseller);
}

const CHRISTMAS_SLUGS = [
  "christmas-cottage",
  "ruby-romance",
  "exotic-orchid-vase",
  "ivory-burgundy",
];

const NEW_YEAR_SLUGS = [
  "ivory-burgundy",
  "green-orchid-luxe",
  "pure-grace",
  "white-serenity",
  "grand-garden-vase",
  "ranunculus-blush",
  "lady-face-vase",
  "orchid-twins",
];

export function getChristmasProducts(): Product[] {
  return CHRISTMAS_SLUGS.map((slug) => getProductBySlug(slug)).filter(
    (p): p is Product => Boolean(p)
  );
}

export function getNewYearProducts(): Product[] {
  return NEW_YEAR_SLUGS.map((slug) => getProductBySlug(slug)).filter(
    (p): p is Product => Boolean(p)
  );
}
