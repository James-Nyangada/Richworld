"use client"

import { motion } from "framer-motion"
import { usePathname } from "next/navigation"
import { whatsappLink } from "@/lib/site"
import WhatsAppIcon from "@/components/packages/WhatsAppIcon"

// Package pages have their own WhatsApp buttons (with the trip in the message),
// and a fixed bar on mobile, so the floating button is not shown there.
const PACKAGE_PAGE = /^\/packages\/[^/]+\/?$/

export default function WhatsAppButton() {
  const pathname = usePathname() || ""
  if (PACKAGE_PAGE.test(pathname) || pathname.startsWith("/booking/thank-you")) return null

  return (
    <motion.a
      href={whatsappLink("Hello! I'm interested in your safari packages. Can you help me plan my adventure?")}
      target="_blank"
      rel="noopener noreferrer"
      data-placement="floating_button"
      className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg hover:shadow-xl"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 1 }}
      aria-label="Chat on WhatsApp"
    >
      <WhatsAppIcon className="w-7 h-7" />
    </motion.a>
  )
}
