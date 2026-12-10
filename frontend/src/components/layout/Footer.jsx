"use client"

import { motion } from "framer-motion"
import { Facebook, Twitter, Instagram, Music2 } from "lucide-react"
import { SITE, whatsappLink } from "@/lib/site"
import WhatsAppIcon from "@/components/packages/WhatsAppIcon"

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Packages", href: "/packages" },
  { name: "Kenya resident offers", href: "/residents" },
  { name: "Safaris for international visitors", href: "/packages?market=international" },
  { name: "Trip finder", href: "/trip-finder" },
  { name: "Best time to visit", href: "/best-time-to-visit" },
  { name: "Blog", href: "/blog" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
]

const socialLinks = [
  { icon: Facebook, href: SITE.social.facebook, label: "Facebook" },
  { icon: Twitter, href: SITE.social.x, label: "X (Twitter)" },
  { icon: Instagram, href: SITE.social.instagram, label: "Instagram" },
  { icon: Music2, href: SITE.social.tiktok, label: "TikTok" },
]

const fade = (delay) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
  viewport: { once: true },
})

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <motion.div {...fade(0)}>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">About Richworld Safaris</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Kenya and Tanzania safaris, beach holidays and holidays abroad. Resident prices in KES, international prices in USD.
            </p>
          </motion.div>

          <motion.div {...fade(0.1)}>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-gray-600 hover:text-blue-600 text-sm transition-colors duration-200">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div {...fade(0.2)}>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Us</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p>
                Phone:{" "}
                <a href={`tel:${SITE.phone}`} data-placement="footer" className="hover:text-blue-600">
                  {SITE.phoneDisplay}
                </a>
              </p>
              <p>
                Email:{" "}
                <a href={`mailto:${SITE.email}`} data-placement="footer" className="hover:text-blue-600">
                  {SITE.email}
                </a>
              </p>
              <p>Address: {SITE.address.street}, {SITE.address.locality}, {SITE.address.countryName}</p>
              <p>Hours: {SITE.openingHours}</p>
              <a
                href={whatsappLink("Hello! I'm interested in your safari packages. Can you help me plan my adventure?")}
                target="_blank"
                rel="noopener noreferrer"
                data-placement="footer"
                className="mt-3 inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium transition-colors duration-200"
              >
                <WhatsAppIcon className="w-4 h-4" />
                WhatsApp Chat
              </a>
            </div>
          </motion.div>

          <motion.div {...fade(0.3)}>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Connect</h3>
            <div className="flex space-x-3 mb-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-blue-600 transition-colors duration-200"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
            <a href="/booking" className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg text-sm font-medium">
              {SITE.cta}
            </a>
          </motion.div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <img src="/richworld-4.png" alt="Richworld Safaris" className="h-[100px] w-auto" />
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-gray-600">
            {/* The year updates automatically */}
            <span suppressHydrationWarning>© {year} Richworld Safaris</span>
            <a href="/privacy" className="hover:text-blue-600 transition-colors duration-200">
              Privacy Policy
            </a>
            <span>
              Designed by{" "}
              <a href="https://estetica-agency.com" className="hover:text-blue-600 transition-colors duration-200">
                Estetica Agency
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
