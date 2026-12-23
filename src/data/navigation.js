export const navItems = [
  { id: 'home', label: 'Home', path: '/', title: 'Home' },
  { id: 'experience', label: 'Experience', path: '/experience', title: 'The Experience' },
  { id: 'bunker', label: 'Bunker', path: '/bunker', title: 'The Bunker' },
  { id: 'menu', label: 'Menu', path: '/menu', title: 'Menu' },
  { id: 'offers', label: 'Offers', path: '/offers', title: 'Offers' },
  { id: 'visit', label: 'Visit', path: '/visit', title: 'Visit Us' },
]

export function findNavItem(pathname) {
  return navItems.find((item) => item.path === pathname) || null
}
