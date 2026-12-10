"use client"

import Script from "next/script"
import { useEffect } from "react"
import { usePathname } from "next/navigation"
import { track } from "@/lib/track"

const GA_ID = process.env.NEXT_PUBLIC_GA_ID
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID

// Only accept well-formed IDs so nothing unexpected is written into the inline scripts
const SAFE_GA = GA_ID && /^G-[A-Z0-9]+$/i.test(GA_ID) ? GA_ID : null
const SAFE_CLARITY = CLARITY_ID && /^[a-z0-9]+$/i.test(CLARITY_ID) ? CLARITY_ID : null

function eventForLink(el) {
  const explicit = el.getAttribute("data-track")
  if (explicit) return explicit
  const href = el.getAttribute("href") || ""
  if (href.startsWith("tel:")) return "phone_click"
  if (href.startsWith("mailto:")) return "email_click"
  if (/wa\.me\/|api\.whatsapp\.com|^whatsapp:/.test(href)) return "whatsapp_click"
  return null
}

export default function Analytics() {
  const pathname = usePathname()

  // WhatsApp, phone and email clicks anywhere on the site
  useEffect(() => {
    const onClick = (e) => {
      const el = e.target?.closest?.("a[href], [data-track]")
      if (!el) return
      const name = eventForLink(el)
      if (!name) return
      track(name, {
        link_url: el.getAttribute("href") || undefined,
        placement: el.getAttribute("data-placement") || undefined,
        page_path: window.location.pathname,
      })
    }
    document.addEventListener("click", onClick, true)
    return () => document.removeEventListener("click", onClick, true)
  }, [])

  // scroll_75: once per page when 75% of the page has been scrolled
  useEffect(() => {
    let fired = false
    const onScroll = () => {
      if (fired) return
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      if (scrollable <= 0) return
      if (window.scrollY / scrollable >= 0.75) {
        fired = true
        track("scroll_75", { page_path: pathname })
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [pathname])

  return (
    <>
      {SAFE_GA && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${SAFE_GA}`} strategy="afterInteractive" />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${SAFE_GA}');`}
          </Script>
        </>
      )}
      {SAFE_CLARITY && (
        <Script id="clarity-init" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${SAFE_CLARITY}");`}
        </Script>
      )}
    </>
  )
}
