import type { MetadataRoute } from "next";
import { books } from "@/data/books";
import { categories } from "@/data/categories";
import { siteConfig } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/categories",
    "/books",
    "/physical-books",
    "/digital-books",
    "/bestsellers",
    "/free-pdfs",
    "/about",
    "/contact",
    "/login",
    "/signup",
    "/cart",
  ].map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const categoryRoutes = categories.map((category) => ({
    url: `${siteConfig.url}${category.href}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const bookRoutes = books.map((book) => ({
    url: `${siteConfig.url}/books/${book.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...categoryRoutes, ...bookRoutes];
}
