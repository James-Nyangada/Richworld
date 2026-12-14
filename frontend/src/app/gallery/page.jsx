import { getGallery } from "@/lib/api"
import { ABOUT_TABS } from "@/lib/nav"
import PageHero, { PhotoBanner } from "@/components/layout/PageHero"
import GalleryGrid from "@/components/gallery/GalleryGrid"
import SectionHeading from "@/components/ui/SectionHeading"

export const revalidate = 300

export const metadata = {
  title: "Gallery",
  description: "Photos from Richworld Safaris trips: wildlife, game drives, camps and beaches in Kenya and Tanzania.",
  alternates: { canonical: "/gallery" },
}

export default async function GalleryPage() {
  const photos = (await getGallery(200)).map(({ _id, imageUrl, caption }) => ({ _id, imageUrl, caption }))
  return (
    <>
      <PageHero title="Gallery" text="Real moments from our safaris." image="/photos/hero-elephants.webp" tabs={ABOUT_TABS} active="/gallery" />
      <section className="container-site py-16">
        <SectionHeading eyebrow="Moments captured" title="Out in the Wild" className="mb-12" />
        {photos.length > 0 ? <GalleryGrid photos={photos} /> : <p className="py-10 text-center text-lg text-gray-600">New photos are on the way. Please check back soon.</p>}
      </section>
      <PhotoBanner title="Your photo could be next" image="/photos/hero-cruiser.webp" />
    </>
  )
}
