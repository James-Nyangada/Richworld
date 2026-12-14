import { Suspense } from "react"
import localFont from "next/font/local"
import { Inter as GeistSans } from "next/font/google"
import { Analytics as VercelAnalytics } from "@vercel/analytics/next"
import { Toaster } from "react-hot-toast"
import TopBar, { TopBarView } from "@/components/layout/TopBar"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import FloatingButtons from "@/components/layout/FloatingButtons"
import Analytics from "@/components/analytics/Analytics"
import { SITE } from "@/lib/site"
import "./globals.css"

const geistSans = GeistSans({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
})

const reey = localFont({
  src: [{ path: "../../public/fonts/reey/Reey-Regular.woff2", weight: "400", style: "normal" }],
  variable: "--font-reey",
})

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Richworld Safaris | Kenya & Tanzania Safaris and Beach Holidays",
    template: "%s | Richworld Safaris",
  },
  description: SITE.description,
  keywords:
    "Kenya safaris, Tanzania safaris, Masai Mara safari, Watamu holiday, Kenya resident offers, African safari packages, travel and tour company Kenya, Richworld Safaris",
  openGraph: {
    siteName: SITE.name,
    type: "website",
    locale: "en_KE",
    images: ["/photos/hero-amboseli.webp"],
  },
  generator: "Estetica-agency",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${reey.variable} font-sans`}>
        <Suspense fallback={<TopBarView />}>
          <TopBar />
        </Suspense>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingButtons />
        <Toaster position="top-right" />
        <Analytics />
        <VercelAnalytics debug={false} />
      </body>
    </html>
  )
}
