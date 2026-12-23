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
    icon: 'user-group',
  },
  {
    name: 'Master',
    slug: 'master',
    parent: 'enlighteners',
    description: 'Master',
    icon: 'user-round-group',
  },
  {
    name: 'Biyanlu',
    slug: 'biyanlu',
    parent: 'koans',
    description: 'Biyanlu',
    icon: 'book',
  },
  {
    name: 'Congronglu',
    slug: 'congronglu',
    parent: 'koans',
    description: 'Congronglu',
    icon: 'book',
  },
  {
    name: 'Tiediji',
    slug: 'tiediji',
    parent: 'koans',
    description: 'Tiediji',
    icon: 'book',
  },
  {
    name: 'Wumenguan',
    slug: 'wumenguan',
    parent: 'koans',
    description: 'Wumenguan',
    icon: 'book',
  },
  {
    name: 'Sutra',
    slug: 'sutra',
    parent: 'means',
    description: 'Sutra',
    icon: 'book',
  },
  {
    name: 'Abhidharma',
    slug: 'abhidharma',
    parent: 'means',
    description: 'Abhidharma',
    icon: "'book'",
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
    icon: "'message-square-more'",
  },
  {
    name: 'pagoda',
    slug: 'pagoda',
    parent: 'pagodas',
    description: 'pagoda',
    icon: 'mountain-snow',
  },
  {
    name: 'place',
    slug: 'place',
    parent: 'places',
    description: 'place',
    icon: 'mountain',
  },
] as const;
