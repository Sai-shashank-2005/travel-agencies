export interface NavLink {
  label: string;
  mobileLabel?: string;
  href: string;
}

export const primaryNavLinks: readonly NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About', mobileLabel: 'About Us', href: '/about' },
  { label: 'Fleet', mobileLabel: 'Our Fleet', href: '/fleet' },
  { label: 'Packages', mobileLabel: 'Tour Packages', href: '/packages' },
  { label: 'Destinations', href: '/destinations' },
  { label: 'Services', href: '/services' },
  { label: 'Gallery', href: '/gallery' },
];

export const footerExploreLinks: readonly NavLink[] = [
  { label: 'About Us', href: '/about' },
  { label: 'Our Fleet', href: '/fleet' },
  { label: 'Tour Packages', href: '/packages' },
  { label: 'Destinations', href: '/destinations' },
];

export const footerServiceLinks: readonly NavLink[] = [
  { label: 'Chauffeur Car Rentals', href: '/services#chauffeur-rentals' },
  { label: 'Airport & Corporate', href: '/services#airport-transfers' },
  { label: 'Journey Gallery', href: '/gallery' },
  { label: 'Contact Concierge', href: '/contact' },
];
