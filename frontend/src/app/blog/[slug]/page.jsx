import { notFound } from "next/navigation"
import { getBlog, getBlogs, getPackages } from "@/lib/api"
import { matchesQuery, slugOf } from "@/lib/packages"
import { articleHtml, plainText } from "@/lib/sanitize"
import { SITE, absoluteUrl } from "@/lib/site"
import { sized } from "@/lib/photos"
import PageHero, { PhotoBanner } from "@/components/layout/PageHero"
import SectionHeading from "@/components/ui/SectionHeading"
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
    <>
      <JsonLd data={articleLd} />
      <PageHero title={post.title} text={post.subtitle} image={post.featuredImage ? sized(post.featuredImage, 1800) : "/photos/hero-elephants.webp"} crumbs={[{ label: "Blog", href: "/blog" }]} />
      <article className="mx-auto max-w-[832px] px-4 py-14">
        <p className="mb-7 text-xs font-medium uppercase text-gray-500"><span className="text-orange-600">{post.category || "Blog"}</span> · {formatDate(published)} · {SITE.name}</p>
        {post.featuredImage && <img src={sized(post.featuredImage, 1200)} alt={post.title} className="mb-9 max-h-[520px] w-full object-cover" />}
        <div
          className="article space-y-5 [&_a]:font-semibold [&_a]:text-gray-900 [&_a]:underline [&_blockquote]:border-l-4 [&_blockquote]:border-orange-500 [&_blockquote]:pl-5 [&_blockquote]:italic [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-gray-900 [&_h3]:mt-8 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-gray-900 [&_ol]:list-decimal [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:pl-6"
          dangerouslySetInnerHTML={{ __html: articleHtml(post.content) }}
        />
        {post.secondaryImage && <img src={sized(post.secondaryImage, 1200)} alt="" loading="lazy" className="mt-9 w-full" />}
      </article>

      {related.length > 0 && (
        <section className="container-site pb-20">
          <SectionHeading title="Trips From This Article" className="mb-12" />
          <div className="grid gap-[30px] md:grid-cols-2 lg:grid-cols-3">{related.map((p) => <PackageCard key={p._id} pkg={p} />)}</div>
        </section>
      )}
      <PhotoBanner title="Ready to see it for yourself?" />
    </>
  )
}
