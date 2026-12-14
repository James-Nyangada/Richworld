import { getBlogs, getPackages } from "@/lib/api"
import { packageUrl } from "@/lib/packages"
import { absoluteUrl } from "@/lib/site"

export const revalidate = 300

const STATIC_PAGES = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/packages", priority: 0.9, changeFrequency: "daily" },
  { path: "/packages?market=international", priority: 0.8, changeFrequency: "weekly" },
  { path: "/residents", priority: 0.8, changeFrequency: "weekly" },
  { path: "/booking", priority: 0.7, changeFrequency: "monthly" },
  { path: "/trip-finder", priority: 0.6, changeFrequency: "monthly" },
  { path: "/best-time-to-visit", priority: 0.6, changeFrequency: "yearly" },
  { path: "/destinations", priority: 0.7, changeFrequency: "monthly" },
  { path: "/faq", priority: 0.6, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.6, changeFrequency: "weekly" },
  { path: "/about", priority: 0.5, changeFrequency: "yearly" },
  { path: "/contact", priority: 0.5, changeFrequency: "yearly" },
  { path: "/gallery", priority: 0.4, changeFrequency: "monthly" },
  { path: "/testimonials", priority: 0.5, changeFrequency: "weekly" },
  { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
]

export default async function sitemap() {
  const [packages, posts] = await Promise.all([getPackages(), getBlogs()])
  return [
    ...STATIC_PAGES.map((p) => ({ url: absoluteUrl(p.path), changeFrequency: p.changeFrequency, priority: p.priority })),
    ...packages.map((pkg) => ({
      url: absoluteUrl(packageUrl(pkg)),
      lastModified: pkg.updatedAt ? new Date(pkg.updatedAt) : undefined,
      changeFrequency: "weekly",
      priority: 0.8,
    })),
    ...posts.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: post.updatedAt ? new Date(post.updatedAt) : undefined,
      changeFrequency: "monthly",
      priority: 0.6,
    })),
  ]
}
