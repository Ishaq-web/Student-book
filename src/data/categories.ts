import type { Category } from "@/types/category";

export const categories: Category[] = [
  {
    id: "school",
    slug: "school",
    name: "School",
    description: "Books for school students.",
    href: "/categories/school",
    icon: "school",
    children: [
      {
        id: "peshawar-board",
        name: "Peshawar Board",
        slug: "peshawar-board",
        children: [
          {
            id: "5th-class",
            name: "5th Class",
            slug: "5th-class",
            children: [
              {
                id: "science",
                name: "Science",
                slug: "science",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "college",
    slug: "college",
    name: "College",
    description: "Intermediate learning resources.",
    href: "/categories/college",
    icon: "college",
  },
  {
    id: "university",
    slug: "university",
    name: "University",
    description: "Higher education books.",
    href: "/categories/university",
    icon: "university",
  },
  {
    id: "test-preparation",
    slug: "test-preparation",
    name: "Test Preparation",
    description: "Prepare for your next exam.",
    href: "/categories/test-preparation",
    icon: "exam",
  },
  {
    id: "reference-books",
    slug: "reference-books",
    name: "Reference Books",
    description: "Expand your knowledge.",
    href: "/categories/reference-books",
    icon: "reference",
  },
  {
    id: "digital-books",
    slug: "digital-books",
    name: "Digital Books",
    description: "Explore educational PDFs.",
    href: "/digital-books",
    icon: "digital",
  },
];
