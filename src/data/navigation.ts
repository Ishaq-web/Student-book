export interface NavItem {
  label: string;
  href: string;
}

export const mainNavigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Categories", href: "/categories" },
  { label: "Physical Books", href: "/physical-books" },
  { label: "Digital Books", href: "/digital-books" },
  { label: "Bestsellers", href: "/bestsellers" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

export const footerQuickLinks: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Explore Books", href: "/books" },
  { label: "Free PDFs", href: "/free-pdfs" },
  { label: "Contact Us", href: "/contact" },
];

export const footerSupportLinks: NavItem[] = [
  { label: "My Account", href: "/login" },
  { label: "Track My Order", href: "/contact" },
  { label: "My Digital Library", href: "/digital-books" },
  { label: "FAQs", href: "/contact" },
  { label: "Help & Support", href: "/contact" },
];

export const footerPolicyLinks: NavItem[] = [
  { label: "Privacy Policy", href: "/about#privacy" },
  { label: "Terms & Conditions", href: "/about#terms" },
  { label: "Shipping Policy", href: "/about#shipping" },
  { label: "Return & Refund Policy", href: "/about#returns" },
];

export const socialLinks = [
  { label: "Facebook", href: "https://facebook.com", platform: "facebook" as const },
  { label: "Instagram", href: "https://instagram.com", platform: "instagram" as const },
  { label: "YouTube", href: "https://youtube.com", platform: "youtube" as const },
];
