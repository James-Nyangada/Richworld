"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { ChevronUp } from "lucide-react"
import { whatsappLink } from "@/lib/site"
import WhatsAppIcon from "@/components/packages/WhatsAppIcon"

// Trip pages have their own WhatsApp buttons (with the trip in the message) and a fixed
// bar on mobile, so the floating WhatsApp button is not shown there.
const PACKAGE_PAGE = /^\/packages\/[^/]+\/?$/

export default function FloatingButtons() {
  const pathname = usePathname() || ""
  const [scrolled, setScrolled] = useState(false)
  const isPackage = PACKAGE_PAGE.test(pathname)
  const showWhatsApp = !isPackage && !pathname.startsWith("/booking/thank-you")

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 700)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <div className={`fixed right-4 z-40 flex flex-col items-center gap-3 sm:right-7 ${isPackage ? "bottom-24 lg:bottom-7" : "bottom-5"}`}>
      {scrolled && (
        <button type="button" onClick={() => window.scrollTo({ top: 0 })} aria-label="Back to top" className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-600 text-white shadow-lg hover:bg-orange-700">
          <ChevronUp size={20} />
        </button>
      )}
      {showWhatsApp && (
        <a
          href={whatsappLink("Hello! I'm interested in your safari packages. Can you help me plan my adventure?")}
          target="_blank"
          rel="noopener noreferrer"
          data-placement="floating_button"
          aria-label="Chat on WhatsApp"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition-transform hover:scale-105 hover:bg-green-600"
        >
          <WhatsAppIcon className="h-7 w-7" />
        </a>
      )}
    </div>
  )
}
