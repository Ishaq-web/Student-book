export type BookFormat = "physical" | "paid-pdf" | "free-pdf";
export type StockStatus = "in-stock" | "out-of-stock";

export interface Book {
  id: string;
  slug: string;
  title: string;
  publisher: string;
  price: number | null;
  currency: "PKR";
  rating?: number;
  reviewCount?: number;
  formats: BookFormat[];
  stock: StockStatus;
  coverImage: string;
  coverAlt: string;
  categoryIds: string[];
  level?: string;
  classLevel?: string;
  subject?: string;
  board?: string;
  isFeatured?: boolean;
  isBestseller?: boolean;
  isNewArrival?: boolean;
  isFreePdf?: boolean;
  description: string;
}

export interface CartItem {
  bookId: string;
  quantity: number;
  format: BookFormat;
}
