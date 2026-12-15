export interface NavLink {
  readonly label: string;
  readonly mobileLabel?: string;
  readonly href: string;
}

export const primaryNavLinks: readonly NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Vehicles', href: '/fleet' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Services', href: '/services' },
  { label: 'Tour Packages', href: '/packages' },
];

export const mobileExtraNavLinks: readonly NavLink[] = [
  { label: 'Gallery', href: '/gallery' },
  { label: 'Location', href: '/location' },
];

export const footerExploreLinks: readonly NavLink[] = [
  { label: 'About Us', href: '/about' },
  { label: 'Vehicles', href: '/fleet' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Services', href: '/services' },
  { label: 'Tour Packages', href: '/packages' },
];

export const footerServiceLinks: readonly NavLink[] = [
  { label: 'Gallery', href: '/gallery' },
  { label: 'Location', href: '/location' },
  { label: 'Contact Us', href: '/contact' },
];
