// slug '' = home. `key` points to nav.* in the language files.
export const navItems = [
  { slug: '', key: 'home' },
  { slug: 'about', key: 'about' },
  { slug: 'products', key: 'products' },
  { slug: 'services', key: 'services' },
  { slug: 'factory', key: 'factory' },
  { slug: 'samples', key: 'samples' },
  { slug: 'quality', key: 'quality' },
  { slug: 'enquiry', key: 'enquiry' },
  { slug: 'contact', key: 'contact' },
] as const;

export const pageSlugs = navItems.filter((n) => n.slug).map((n) => n.slug);
