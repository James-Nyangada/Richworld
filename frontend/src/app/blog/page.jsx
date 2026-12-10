import { getBlogs } from "@/lib/api"
import { plainText } from "@/lib/sanitize"
import { SITE } from "@/lib/site"

export const revalidate = 300

export const metadata = {
  title: "Safari & travel blog",
  description: "Safari tips, destination guides and holiday ideas for Kenya, Tanzania and beyond from the Richworld Safaris team.",
  alternates: { canonical: "/blog" },
}

function formatDate(value) {
  const d = new Date(value)
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
}

export default async function BlogPage() {
  const posts = await getBlogs()
  return (
    <div className="min-h-screen bg-white pt-32 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">Safari & travel blog</h1>
        <p className="text-lg text-gray-600 mb-10 max-w-2xl">Destination guides, safari tips and holiday ideas from our team.</p>

        {posts.length === 0 ? (
          <div className="rounded-2xl bg-gray-50 p-10 text-center">
            <p className="text-gray-700 mb-4">Our first articles are on the way. In the meantime, browse our trips or see when to go.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="/packages" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold">Browse trips</a>
              <a href="/best-time-to-visit" className="border border-gray-300 px-6 py-3 rounded-lg font-semibold">Best time to visit</a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <a key={post._id} href={`/blog/${post.slug}`} className="group block rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-shadow">
                {post.featuredImage && (
                  <img src={post.featuredImage} alt={post.title} loading="lazy" className="w-full h-56 object-cover" />
                )}
                <div className="p-6">
                  <p className="text-sm text-gray-500 mb-2">
                    {[post.category, formatDate(post.date || post.createdAt)].filter(Boolean).join(" · ")}
                  </p>
                  <h2 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-700">{post.title}</h2>
                  <p className="text-gray-600">{post.subtitle || plainText(post.content, 140)}</p>
                </div>
              </a>
            ))}
          </div>
        )}

        <div className="mt-16 text-center">
          <a href="/booking" className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-10 py-3.5 rounded-lg font-bold">
            {SITE.cta}
          </a>
        </div>
      </div>
    </div>
  )
}
