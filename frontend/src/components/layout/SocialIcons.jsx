import { Facebook, Instagram } from "lucide-react"
import { SITE } from "@/lib/site"

const glyph = (d) =>
  function Glyph({ size = 16 }) {
    return <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true"><path d={d} /></svg>
  }

const TikTok = glyph("M16.6 5.8A4.8 4.8 0 0 1 15.5 2h-3.4v13.6a2.9 2.9 0 1 1-2-2.8V9.3a6.3 6.3 0 1 0 5.4 6.2V8.7a8 8 0 0 0 4.7 1.5V6.8a4.8 4.8 0 0 1-3.6-1z")
const X = glyph("M18.2 2.5h3.3l-7.2 8.2 8.5 11.2h-6.7l-5.2-6.8-6 6.8H1.6l7.7-8.8L1.2 2.5H8l4.7 6.2zm-1.2 17.5h1.8L7 4.3H5z")

export const SOCIALS = [
  { icon: TikTok, href: SITE.social.tiktok, label: "TikTok", handle: SITE.handles.tiktok },
  { icon: Facebook, href: SITE.social.facebook, label: "Facebook", handle: SITE.handles.facebook },
  { icon: Instagram, href: SITE.social.instagram, label: "Instagram", handle: SITE.handles.instagram },
  { icon: X, href: SITE.social.x, label: "X (Twitter)" },
]

/** Accounts whose name is written out (footer, contact page, homepage). */
export const NAMED_SOCIALS = ["Instagram", "Facebook", "TikTok"].map((label) => SOCIALS.find((s) => s.label === label))
