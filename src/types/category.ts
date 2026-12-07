export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  href: string;
  icon: "school" | "college" | "university" | "exam" | "reference" | "digital";
  children?: CategoryNode[];
}

export interface CategoryNode {
  id: string;
  name: string;
  slug: string;
  children?: CategoryNode[];
}
