import PageHero from "@/components/layout/PageHero"

export const metadata = { title: "Page not found" }

export default function NotFound() {
  return (
    <>
      <PageHero title="Page Not Found" image="/photos/hero-elephants.webp" />
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <p className="article mb-8">This page has wandered off into the bush. Try one of these instead.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <a href="/packages" className="btn-accent">Browse trips</a>
          <a href="/" className="btn-outline">Go to the homepage</a>
        </div>
      </div>
    </>
  )
}
