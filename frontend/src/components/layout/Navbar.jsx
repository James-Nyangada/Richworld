"use client"

import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import { ChevronDown, Menu, Search, X } from "lucide-react"
import { SITE } from "@/lib/site"
import { MAIN_NAV } from "@/lib/nav"

function isActive(item, pathname) {
  const paths = [item.href, ...(item.children || []).map((c) => c.href)].map((h) => h.split(/[?#]/)[0])
  return paths.some((p) => pathname === p || (p !== "/" && pathname.startsWith(`${p}/`)))
}

function SearchOverlay({ onClose }) {
  const input = useRef(null)
  useEffect(() => {
    input.current?.focus()
    const onKey = (e) => e.key === "Escape" && onClose()
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [onClose])

  return (
    <div role="dialog" aria-modal="true" aria-label="Search trips" className="fixed inset-0 z-[70] flex items-center justify-center bg-gray-900/95 px-4">
      <button type="button" onClick={onClose} aria-label="Close search" className="absolute right-5 top-5 p-2 text-white hover:text-orange-400">
        <X size={32} />
      </button>
      <form action="/packages" method="get" className="w-full max-w-2xl">
        <label htmlFor="site-search" className="mb-6 block text-center font-reey text-4xl text-white md:text-5xl">Where would you like to go?</label>
        <div className="flex border-b-2 border-white/60 focus-within:border-orange-500">
          <input ref={input} id="site-search" name="q" maxLength={80} placeholder="Masai Mara, Watamu, Dubai…" className="min-w-0 flex-1 bg-transparent py-4 text-xl text-white placeholder:text-white/60 focus:outline-none" />
          <button type="submit" aria-label="Search" className="px-4 text-white hover:text-orange-400"><Search size={26} /></button>
        </div>
      </form>
    </div>
  )
}

export default function Navbar() {
  const [stuck, setStuck] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const pathname = usePathname() || "/"

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 260)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen || searchOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [menuOpen, searchOpen])

  // White text on the shaded banner, dark text on the white bar after scrolling.
  // Do not base colours on the pathname: pages pre-rendered on Vercel can disagree with the
  // browser about it, and React then keeps the wrong colour classes.
  const dark = stuck
  const text = dark ? "text-gray-900" : "text-white"

  return (
    <header className={stuck ? "header-drop fixed inset-x-0 top-0 z-50 bg-white shadow-md" : "absolute inset-x-0 z-50 border-b border-white/20"}>
      <div className={`container-site flex items-center justify-between gap-3 ${stuck ? "h-[72px]" : "h-[92px]"}`}>
        <a href="/" aria-label="Richworld Safaris home" className="shrink-0">
          <img src="/photos/logo.png" alt="Richworld Safaris" width="445" height="250" className={`w-auto ${stuck ? "h-12" : "h-14 sm:h-[68px]"} ${dark ? "" : "brightness-0 invert"}`} />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center">
            {MAIN_NAV.map((item) => (
              <li key={item.label} className="group relative">
                <a
                  href={item.href}
                  aria-current={isActive(item, pathname) ? "page" : undefined}
                  className={`flex items-center gap-1 px-3 py-5 text-xs font-semibold uppercase tracking-[1.5px] transition-colors xl:px-4 ${text} ${dark ? "hover:text-orange-600" : "hover:text-orange-400"}`}
                >
                  <span className={isActive(item, pathname) ? "border-b-2 border-orange-500 pb-1" : "border-b-2 border-transparent pb-1"}>{item.label}</span>
                  {item.children && <ChevronDown size={13} aria-hidden="true" className="mb-1" />}
                </a>
                {item.children && (
                  <ul className="invisible absolute left-0 top-full min-w-64 translate-y-2 rounded-[3px] border-t-2 border-orange-500 bg-white py-3 opacity-0 shadow-xl transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    {item.children.map((c) => (
                      <li key={c.label}>
                        <a href={c.href} className="block px-6 py-2.5 text-[13px] font-medium text-gray-600 hover:bg-orange-50 hover:text-orange-700">{c.label}</a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1 sm:gap-4">
          <button type="button" onClick={() => setSearchOpen(true)} aria-label="Search trips" className={`p-2 ${text} hover:text-orange-500`}>
            <Search size={24} />
          </button>
          <a href="/booking" className="btn-header bg-blue-600 px-3 py-3 text-[11px] hover:bg-blue-700 sm:px-5 sm:py-4 sm:text-[13px]">{SITE.cta}</a>
          <button type="button" onClick={() => setMenuOpen(true)} aria-label="Open menu" aria-expanded={menuOpen} className={`p-1 lg:hidden ${text}`}>
            <Menu size={30} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-[60] lg:hidden">
          <button type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)} className="absolute inset-0 bg-black/60" />
          <div className="absolute inset-y-0 right-0 w-[86%] max-w-sm overflow-y-auto bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <img src="/photos/logo.png" alt="" className="h-12 w-auto" />
              <button type="button" onClick={() => setMenuOpen(false)} aria-label="Close menu" className="p-2 text-gray-900"><X size={28} /></button>
            </div>
            <ul className="divide-y divide-gray-100">
              {MAIN_NAV.map((item) => (
                <li key={item.label} className="py-1">
                  {item.children ? (
                    <details open={isActive(item, pathname)} className="group">
                      <summary className="flex cursor-pointer list-none items-center justify-between py-3 text-sm font-semibold uppercase tracking-wider text-gray-900">
                        {item.label}
                        <ChevronDown size={18} className="transition-transform group-open:rotate-180" />
                      </summary>
                      <ul className="pb-3 pl-3">
                        {item.children.map((c) => (
                          <li key={c.label}>
                            <a href={c.href} onClick={() => setMenuOpen(false)} className="block py-2.5 text-gray-600">{c.label}</a>
                          </li>
                        ))}
                      </ul>
                    </details>
                  ) : (
                    <a href={item.href} className="block py-3 text-sm font-semibold uppercase tracking-wider text-gray-900">{item.label}</a>
                  )}
                </li>
              ))}
            </ul>
            <a href="/booking" className="btn-primary mt-6 w-full">{SITE.cta}</a>
            <a href={`tel:${SITE.phone}`} data-placement="mobile_menu" className="mt-4 block text-center font-semibold text-gray-700">{SITE.phoneDisplay}</a>
          </div>
        </div>
      )}

      {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} />}
    </header>
  )
}
