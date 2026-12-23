export const docsParentCategories = [
  {
    slug: 'enlighteners',
    name: 'Enlighteners',
    description: 'enlighteners.',
  },
  {
    slug: 'koans',
    name: 'Koans',
    description: 'koans',
  },
  {
    slug: 'means',
    name: 'Means',
    description: 'means',
  },
  {
    slug: 'pagodas',
    name: 'Pagodas',
    description: 'pagodas',
  },
  {
    slug: 'places',
    name: 'Places',
    description: 'places',
  },
] as const;

/** `icon` is a file name from `src/icons/lucide`. */
export const docsCategories = [
  {
    name: 'Buddha and Bodhisattva',
    slug: 'buddha-and-bodhisattva',
    parent: 'enlighteners',
    description: 'Buddha and Bodhisattva',
    icon: 'sun',
  },
  {
    name: 'Master',
    slug: 'master',
    parent: 'enlighteners',
    description: 'Master',
    icon: 'sparkles',
  },
  {
    name: 'Biyanlu',
    slug: 'biyanlu',
    parent: 'koans',
    description: 'Biyanlu',
    icon: 'scroll-text',
  },
  {
    name: 'Congronglu',
    slug: 'congronglu',
    parent: 'koans',
    description: 'Congronglu',
    icon: 'scroll-text',
  },
  {
    name: 'Tiediji',
    slug: 'tiediji',
    parent: 'koans',
    description: 'Tiediji',
    icon: 'scroll-text',
  },
  {
    name: 'Wumenguan',
    slug: 'wumenguan',
    parent: 'koans',
    description: 'Wumenguan',
    icon: 'scroll-text',
  },
  {
    name: 'Sutra',
    slug: 'sutra',
    parent: 'means',
    description: 'Sutra',
    icon: 'book-open',
  },
  {
    name: 'Abhidharma',
    slug: 'abhidharma',
    parent: 'means',
    description: 'Abhidharma',
    icon: 'book-open',
  },
  {
    name: 'Saying',
    slug: 'saying',
    parent: 'means',
    description: 'Saying',
    icon: 'message-circle',
  },
  {
    name: 'Gatha',
    slug: 'gatha',
    parent: 'means',
    description: 'Gatha',
    icon: 'message-circle',
  },
  {
    name: 'pagoda',
    slug: 'pagoda',
    parent: 'pagodas',
    description: 'pagoda',
    icon: 'flag',
  },
  {
    name: 'place',
    slug: 'place',
    parent: 'places',
    description: 'place',
    icon: 'flag',
  },
] as const;
