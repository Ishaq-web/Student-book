import type { Book } from "@/types/book";

export const books: Book[] = [
  {
    id: "fundamentals-mathematics-class-9",
    slug: "fundamentals-of-mathematics-class-9",
    title: "Fundamentals of Mathematics – Class 9",
    publisher: "Khyber Education Press",
    price: 1150,
    currency: "PKR",
    rating: 4.8,
    reviewCount: 320,
    formats: ["physical", "paid-pdf"],
    stock: "in-stock",
    coverImage: "/books/mathematics-9.svg",
    coverAlt: "Cover of Fundamentals of Mathematics Class 9",
    categoryIds: ["school"],
    level: "School",
    classLevel: "9th Class",
    subject: "Mathematics",
    board: "Peshawar Board",
    isFeatured: true,
    description:
      "A clear and structured mathematics textbook designed for Class 9 students preparing for board examinations.",
  },
  {
    id: "general-science-class-8",
    slug: "general-science-class-8",
    title: "General Science – Class 8",
    publisher: "Al-Hamd Publishers",
    price: 1050,
    currency: "PKR",
    rating: 4.7,
    reviewCount: 245,
    formats: ["physical", "paid-pdf"],
    stock: "in-stock",
    coverImage: "/books/science-8.svg",
    coverAlt: "Cover of General Science Class 8",
    categoryIds: ["school"],
    level: "School",
    classLevel: "8th Class",
    subject: "Science",
    isFeatured: true,
    description:
      "An engaging science textbook covering essential concepts for Class 8 learners.",
  },
  {
    id: "english-grammar-class-10",
    slug: "english-grammar-composition-class-10",
    title: "English Grammar & Composition – Class 10",
    publisher: "Bright Academic Press",
    price: 1200,
    currency: "PKR",
    formats: ["physical"],
    stock: "in-stock",
    coverImage: "/books/english-10.svg",
    coverAlt: "Cover of English Grammar and Composition Class 10",
    categoryIds: ["school"],
    level: "School",
    classLevel: "10th Class",
    subject: "English",
    isFeatured: true,
    description:
      "A complete guide to English grammar and composition for Class 10 students.",
  },
  {
    id: "pakistan-studies-class-9",
    slug: "pakistan-studies-class-9",
    title: "Pakistan Studies – Class 9",
    publisher: "National Book House",
    price: 1000,
    currency: "PKR",
    formats: ["physical"],
    stock: "in-stock",
    coverImage: "/books/pakistan-studies-9.svg",
    coverAlt: "Cover of Pakistan Studies Class 9",
    categoryIds: ["school"],
    level: "School",
    classLevel: "9th Class",
    subject: "Pakistan Studies",
    isFeatured: true,
    description:
      "An informative Pakistan Studies textbook tailored for Class 9 academic requirements.",
  },
  {
    id: "computer-science-class-9",
    slug: "computer-science-class-9",
    title: "Computer Science – Class 9",
    publisher: "TechLearn Press",
    price: 1100,
    currency: "PKR",
    formats: ["physical", "paid-pdf"],
    stock: "in-stock",
    coverImage: "/books/computer-9.svg",
    coverAlt: "Cover of Computer Science Class 9",
    categoryIds: ["school", "digital-books"],
    level: "School",
    classLevel: "9th Class",
    subject: "Computer Science",
    isFeatured: true,
    isBestseller: true,
    description:
      "Practical computer science fundamentals for Class 9 students entering digital literacy.",
  },
  {
    id: "fundamentals-physics-class-10",
    slug: "fundamentals-of-physics-class-10",
    title: "Fundamentals of Physics – Class 10",
    publisher: "Modern Academic Press",
    price: 1250,
    currency: "PKR",
    formats: ["physical"],
    stock: "in-stock",
    coverImage: "/books/physics-10.svg",
    coverAlt: "Cover of Fundamentals of Physics Class 10",
    categoryIds: ["school"],
    level: "School",
    classLevel: "10th Class",
    subject: "Physics",
    isFeatured: true,
    description:
      "A comprehensive physics textbook supporting Class 10 board exam preparation.",
  },
  {
    id: "chemistry-class-11",
    slug: "chemistry-class-11",
    title: "Chemistry – Class 11",
    publisher: "Modern Academic Press",
    price: 1450,
    currency: "PKR",
    formats: ["physical"],
    stock: "in-stock",
    coverImage: "/books/chemistry-11.svg",
    coverAlt: "Cover of Chemistry Class 11",
    categoryIds: ["college"],
    level: "College",
    classLevel: "11th Class",
    subject: "Chemistry",
    isBestseller: true,
    description:
      "Intermediate chemistry concepts presented with clarity for Class 11 students.",
  },
  {
    id: "biology-class-10",
    slug: "biology-class-10",
    title: "Biology – Class 10",
    publisher: "EduLearn Publishers",
    price: 1350,
    currency: "PKR",
    formats: ["physical"],
    stock: "in-stock",
    coverImage: "/books/biology-10.svg",
    coverAlt: "Cover of Biology Class 10",
    categoryIds: ["school"],
    level: "School",
    classLevel: "10th Class",
    subject: "Biology",
    isBestseller: true,
    isNewArrival: true,
    description:
      "Biology essentials for Class 10 with structured chapters and exam-focused content.",
  },
  {
    id: "computer-studies-class-9",
    slug: "computer-studies-class-9",
    title: "Computer Studies – Class 9",
    publisher: "TechLearn Press",
    price: 1100,
    currency: "PKR",
    formats: ["physical", "paid-pdf"],
    stock: "in-stock",
    coverImage: "/books/computer-studies-9.svg",
    coverAlt: "Cover of Computer Studies Class 9",
    categoryIds: ["school", "digital-books"],
    level: "School",
    classLevel: "9th Class",
    subject: "Computer Studies",
    isBestseller: true,
    isNewArrival: true,
    description:
      "Computer studies made accessible for Class 9 learners building digital skills.",
  },
  {
    id: "islamiyat-class-10",
    slug: "islamiyat-compulsory-class-10",
    title: "Islamiyat (Compulsory) – Class 10",
    publisher: "Dar-ul-Ilm Publishers",
    price: 950,
    currency: "PKR",
    formats: ["physical"],
    stock: "in-stock",
    coverImage: "/books/islamiyat-10.svg",
    coverAlt: "Cover of Islamiyat Compulsory Class 10",
    categoryIds: ["school"],
    level: "School",
    classLevel: "10th Class",
    subject: "Islamiyat",
    isBestseller: true,
    isNewArrival: true,
    description:
      "Compulsory Islamiyat textbook aligned with Class 10 curriculum requirements.",
  },
  {
    id: "physics-class-10-pdf",
    slug: "physics-class-10-free-pdf",
    title: "Physics – Class 10",
    publisher: "Student Book Agency",
    price: null,
    currency: "PKR",
    formats: ["free-pdf"],
    stock: "in-stock",
    coverImage: "/books/physics-10-free.svg",
    coverAlt: "Cover of Free Physics Class 10 PDF",
    categoryIds: ["digital-books", "school"],
    level: "School",
    classLevel: "10th Class",
    subject: "Physics",
    isFreePdf: true,
    description:
      "A free educational PDF for Class 10 Physics. Sign in to read online or download.",
  },
  {
    id: "urdu-class-9-pdf",
    slug: "urdu-class-9-free-pdf",
    title: "Urdu – Class 9",
    publisher: "Student Book Agency",
    price: null,
    currency: "PKR",
    formats: ["free-pdf"],
    stock: "in-stock",
    coverImage: "/books/urdu-9-free.svg",
    coverAlt: "Cover of Free Urdu Class 9 PDF",
    categoryIds: ["digital-books", "school"],
    level: "School",
    classLevel: "9th Class",
    subject: "Urdu",
    isFreePdf: true,
    description:
      "A free Urdu educational PDF for Class 9. Sign in to read online or download.",
  },
  {
    id: "mathematics-class-8-pdf",
    slug: "mathematics-class-8-free-pdf",
    title: "Mathematics – Class 8",
    publisher: "Student Book Agency",
    price: null,
    currency: "PKR",
    formats: ["free-pdf"],
    stock: "in-stock",
    coverImage: "/books/mathematics-8-free.svg",
    coverAlt: "Cover of Free Mathematics Class 8 PDF",
    categoryIds: ["digital-books", "school"],
    level: "School",
    classLevel: "8th Class",
    subject: "Mathematics",
    isFreePdf: true,
    description:
      "A free Mathematics PDF for Class 8. Sign in to read online or download.",
  },
  {
    id: "general-science-class-5-pdf",
    slug: "general-science-class-5-free-pdf",
    title: "General Science – Class 5",
    publisher: "Student Book Agency",
    price: null,
    currency: "PKR",
    formats: ["free-pdf"],
    stock: "in-stock",
    coverImage: "/books/science-5-free.svg",
    coverAlt: "Cover of Free General Science Class 5 PDF",
    categoryIds: ["digital-books", "school"],
    level: "School",
    classLevel: "5th Class",
    subject: "Science",
    board: "Peshawar Board",
    isFreePdf: true,
    description:
      "A free General Science PDF for Class 5. Sign in to read online or download.",
  },
];

export function getFeaturedBooks(): Book[] {
  return books.filter((book) => book.isFeatured);
}

export function getBestsellerBooks(): Book[] {
  return books.filter((book) => book.isBestseller);
}

export function getNewArrivalBooks(): Book[] {
  return books.filter((book) => book.isNewArrival);
}

export function getFreePdfBooks(): Book[] {
  return books.filter((book) => book.isFreePdf);
}

export function getPhysicalBooks(): Book[] {
  return books.filter((book) => book.formats.includes("physical"));
}

export function getDigitalBooks(): Book[] {
  return books.filter(
    (book) =>
      book.formats.includes("paid-pdf") || book.formats.includes("free-pdf"),
  );
}

export function getBookBySlug(slug: string): Book | undefined {
  return books.find((book) => book.slug === slug);
}

export function formatPrice(price: number | null): string {
  if (price === null) return "Free";
  return `Rs. ${price.toLocaleString("en-PK")}`;
}
