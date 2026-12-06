export type NavItem = { href: string; label: string };

export const navBefore: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/how-it-works", label: "What we do" },
];

export const navAfter: NavItem[] = [
  { href: "/pricing", label: "Pricing" },
  { href: "/resources", label: "Resources" },
  { href: "/about", label: "About" },
];

export const roleCategories: NavItem[] = [
  { href: "/services/accounting-finance", label: "Accounting & Finance" },
  { href: "/services/construction-services", label: "Construction Services" },
  { href: "/services/creative-marketing", label: "Creative & Marketing" },
  { href: "/services/admin-back-office", label: "Admin & Back Office" },
  { href: "/services/real-estate", label: "Real Estate Support" },
  { href: "/services/it-tech", label: "IT & Tech" },
];
