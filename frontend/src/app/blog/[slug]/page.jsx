import { notFound } from "next/navigation"
import { getBlog, getBlogs, getPackages } from "@/lib/api"
import { matchesQuery, slugOf } from "@/lib/packages"
import { articleHtml, plainText } from "@/lib/sanitize"
import { SITE, absoluteUrl } from "@/lib/site"
import PackageCard from "@/components/packages/PackageCard"
import JsonLd from "@/components/seo/JsonLd"

export const revalidate = 300

export async function generateStaticParams() {
  const posts = await getBlogs()
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const post = await getBlog(slug)
  if (!post) return { title: "Article not found", robots: { index: false } }
  const description = post.subtitle || plainText(post.content, 155)
  return {
    title: post.title,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { title: post.title, description, type: "article", images: post.featuredImage ? [post.featuredImage] : undefined },
  }
}

/** Packages chosen in the admin first; otherwise packages whose destination the article mentions. */
function packagesFor(post, all) {
  const chosen = (post.relatedPackages || []).map((s) => all.find((p) => slugOf(p) === s)).filter(Boolean)
  if (chosen.length) return chosen.slice(0, 3)
  const text = `${post.title} ${post.category || ""} ${plainText(post.content, 5000)}`.toLowerCase()
  const mentioned = all.filter((p) => {
    const words = String(p.location || "").toLowerCase().split(/[^a-z]+/).filter((w) => w.length > 4)
    return words.some((w) => text.includes(w)) || matchesQuery(p, post.category)
  })
  return (mentioned.length ? mentioned : all).slice(0, 3)
}

function formatDate(value) {
  const d = new Date(value)
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params
  const [post, packages] = await Promise.all([getBlog(slug), getPackages()])
  if (!post) notFound()

  const related = packagesFor(post, packages)
  const published = post.date || post.createdAt

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.subtitle || plainText(post.content, 155),
    image: post.featuredImage ? [post.featuredImage] : undefined,
    datePublished: published,
    dateModified: post.updatedAt || published,
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
    author: { "@type": "Organization", name: SITE.name, url: SITE.url },
    publisher: { "@type": "Organization", name: SITE.name, logo: { "@type": "ImageObject", url: absoluteUrl("/richworld-4.png") } },
  }

  return (
    <div className="min-h-screen bg-white pt-32 pb-16 px-4">
      <JsonLd data={articleLd} />
      <article className="max-w-3xl mx-auto">
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-4">
          <a href="/blog" className="hover:text-blue-700">Blog</a>
          {post.category ? ` / ${post.category}` : ""}
        </nav>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">{post.title}</h1>
        {post.subtitle && <p className="text-xl text-gray-600 mb-3">{post.subtitle}</p>}
        <p className="text-sm text-gray-500 mb-8">{formatDate(published)}</p>
        {post.featuredImage && <img src={post.featuredImage} alt={post.title} className="w-full rounded-2xl mb-8 max-h-[480px] object-cover" />}
        <div
          className="prose-article text-gray-800 leading-relaxed space-y-4 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:mt-8 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:mt-6 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_a]:text-blue-700 [&_a]:underline [&_blockquote]:border-l-4 [&_blockquote]:pl-4 [&_blockquote]:italic"
          dangerouslySetInnerHTML={{ __html: articleHtml(post.content) }}
        />
        {post.secondaryImage && <img src={post.secondaryImage} alt="" loading="lazy" className="w-full rounded-2xl mt-8" />}
      </article>

      {related.length > 0 && (
        <section className="max-w-7xl mx-auto mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Trips from this article</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((p) => (
              <PackageCard key={p._id} pkg={p} />
            ))}
          </div>
        </section>
      )}

      <div className="max-w-3xl mx-auto mt-12 text-center">
        <a href="/booking" className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-10 py-3.5 rounded-lg font-bold">
          {SITE.cta}
        </a>
      </div>
    </div>
  )
}
