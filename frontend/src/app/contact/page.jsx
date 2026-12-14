import { Clock, Mail, MapPin, Phone, Share2 } from "lucide-react"
import { getTestimonials } from "@/lib/api"
import { ratingSummary } from "@/lib/reviews"
import { ABOUT_TABS } from "@/lib/nav"
import { SITE, whatsappLink } from "@/lib/site"
import PageHero from "@/components/layout/PageHero"
import { NAMED_SOCIALS } from "@/components/layout/SocialIcons"
import ContactForm from "@/components/contact/ContactForm"
import WhatsAppIcon from "@/components/packages/WhatsAppIcon"
import Stars from "@/components/ui/Stars"

export const revalidate = 300

export const metadata = {
  title: "Contact us",
  description: "Call, WhatsApp, email or visit Richworld Safaris in Kenya. A travel consultant replies within 24 hours.",
  alternates: { canonical: "/contact" },
}

function Detail({ icon: Icon, title, children }) {
  return (
    <div className="flex gap-5">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-orange-50 text-orange-600"><Icon size={21} aria-hidden="true" /></span>
      <div>
        <h3 className="mb-1.5 text-lg text-gray-900">{title}</h3>
        <div className="space-y-1 leading-relaxed text-gray-600">{children}</div>
      </div>
    </div>
  )
}

export default async function ContactPage() {
  const { count, average } = ratingSummary(await getTestimonials())
  return (
    <>
      <PageHero title="Contact Us" text="Questions, bookings or travel plans: our team is ready to help." image="/photos/impalas.webp" tabs={ABOUT_TABS} active="/contact" />
      <div className="container-site grid max-w-[1180px] gap-x-20 gap-y-14 grid-cols-[minmax(0,1fr)] py-16 lg:grid-cols-[360px_minmax(0,1fr)]">
        <section aria-label="Contact details" className="space-y-9">
          <Detail icon={Phone} title="Phone / WhatsApp">
            <p><a href={`tel:${SITE.phone}`} data-placement="contact_page" className="hover:text-orange-600">{SITE.phoneDisplay}</a></p>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" data-placement="contact_page" className="btn-whatsapp mt-2"><WhatsAppIcon className="h-4 w-4" /> Chat on WhatsApp</a>
          </Detail>
          <Detail icon={Mail} title="Email">
            <p><a href={`mailto:${SITE.email}`} data-placement="contact_page" className="hover:text-orange-600">{SITE.email}</a></p>
          </Detail>
          <Detail icon={Share2} title="Follow us">
            {NAMED_SOCIALS.map(({ icon: Icon, href, label, handle }) => (
              <p key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" data-placement="contact_page" aria-label={`${label}: ${handle}`} className="flex items-center gap-2 hover:text-orange-600"><Icon size={16} /> {handle}</a>
              </p>
            ))}
          </Detail>
          <Detail icon={MapPin} title="Our office">
            <p>Laxmi Plaza, 3rd floor, room 9</p>
            <p>Biashara Street</p>
            <p className="text-sm">Postal address: {SITE.address.street}, {SITE.address.locality}</p>
          </Detail>
          <Detail icon={Clock} title="Opening hours"><p>{SITE.openingHours}</p></Detail>
          {count > 0 && (
            <a href="/testimonials" className="block w-fit px-9 py-5 text-center shadow-[0_2px_14px_rgba(0,0,0,0.12)] hover:shadow-lg">
              <span className="block text-sm font-semibold text-gray-800">Guest rating</span>
              <span className="my-1.5 flex items-center justify-center gap-2 text-xl font-bold text-gray-900">{average.toFixed(1)} <Stars rating={average} /></span>
              <span className="text-sm text-gray-600 underline underline-offset-2">Read our {count} review{count > 1 ? "s" : ""}</span>
            </a>
          )}
        </section>
        <section className="min-w-0">
          <h2 className="mb-7 text-2xl text-gray-900">Or fill in the form below</h2>
          <ContactForm />
        </section>
      </div>
      <iframe
        title="Map: Laxmi Plaza, Biashara Street"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.819366831776!2d36.820513280758!3d-1.282161614724665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f11d6fe5424f5%3A0x601846b4dc96a1a4!2sLAXMI%20PLAZA!5e0!3m2!1sen!2ske!4v1773241296772!5m2!1sen!2ske"
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-96 w-full border-0"
      />
    </>
  )
}
