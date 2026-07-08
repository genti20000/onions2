import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://no-onions.vercel.app";
  const pages = [
    "",
    "/shop",
    "/product/core-tee",
    "/product/entry-tee",
    "/product/premium-tee",
    "/about",
    "/fit-guide",
    "/fabric-care",
    "/sustainability",
    "/contact",
    "/shipping-returns",
    "/privacy-policy",
    "/terms",
  ];

  return pages.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" || path === "/shop" || path.startsWith("/product/") ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/shop" || path === "/product/core-tee" ? 0.9 : 0.6,
  }));
}
