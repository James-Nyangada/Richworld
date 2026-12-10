import { SITE, whatsappLink, packageWhatsappMessage } from "@/lib/site"
import WhatsAppIcon from "./WhatsAppIcon"

/** "Plan my safari" + WhatsApp buttons for a package; used in the sidebar. */
export function PackageActions({ pkg, slug }) {
  return (
    <div className="space-y-3">
      <a
        href={`/booking?package=${encodeURIComponent(slug)}`}
        className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-lg shadow-lg shadow-blue-200 transition-colors"
      >
        {SITE.cta}
      </a>
      <a
        href={whatsappLink(packageWhatsappMessage(pkg.name))}
        target="_blank"
        rel="noopener noreferrer"
        data-placement="package_sidebar"
        className="flex items-center justify-center gap-2 w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-lg transition-colors"
      >
        <WhatsAppIcon />
        Ask on WhatsApp
      </a>
    </div>
  )
}

/** Fixed bar at the bottom of the screen on mobile. */
export function MobileActionBar({ pkg, slug }) {
  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur border-t border-gray-200 px-4 py-3 flex gap-3 shadow-[0_-4px_12px_rgba(0,0,0,0.08)]">
      <a
        href={whatsappLink(packageWhatsappMessage(pkg.name))}
        target="_blank"
        rel="noopener noreferrer"
        data-placement="package_mobile_bar"
        className="flex-1 flex items-center justify-center gap-2 bg-green-500 active:bg-green-600 text-white font-semibold py-3 rounded-lg"
      >
        <WhatsAppIcon />
        WhatsApp
      </a>
      <a
        href={`/booking?package=${encodeURIComponent(slug)}`}
        className="flex-1 text-center bg-blue-600 active:bg-blue-700 text-white font-semibold py-3 rounded-lg"
      >
        {SITE.cta}
      </a>
    </div>
  )
}
