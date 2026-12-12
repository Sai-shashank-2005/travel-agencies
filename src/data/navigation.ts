export interface NavLink {
  readonly label: string;
  readonly mobileLabel?: string;
  readonly href: string;
}

export const primaryNavLinks: readonly NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About', mobileLabel: 'About Us', href: '/about' },
  { label: 'Fleet', mobileLabel: 'Our Fleet', href: '/fleet' },
  { label: 'Tariff', mobileLabel: 'Tariff', href: '/tariff' },
  { label: 'Packages', mobileLabel: 'Tour Packages', href: '/packages' },
  { label: 'Destinations', href: '/destinations' },
  { label: 'Services', href: '/services' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Location', mobileLabel: 'Find Us / Location', href: '/location' },
];

export const footerExploreLinks: readonly NavLink[] = [
  { label: 'About Us', href: '/about' },
  { label: 'Our Fleet', href: '/fleet' },
  { label: 'Transparent Tariffs', href: '/tariff' },
  { label: 'Tour Packages', href: '/packages' },
  { label: 'Destinations', href: '/destinations' },
];

export const footerServiceLinks: readonly NavLink[] = [
  { label: 'Services', href: '/services' },
  { label: 'Travel Gallery', href: '/gallery' },
  { label: 'Find Us / Location', href: '/location' },
  { label: 'Contact & WhatsApp', href: '/contact' },
];
