"use client"

import { useEffect, useRef, useState } from "react"

/** Boxed tabs. Every panel stays in the HTML, so search engines read all of it. */
export default function PackageTabs({ tabs }) {
  const [active, setActive] = useState(tabs[0].id)
  const refs = useRef({})

  // Open the tab named in the address, e.g. /packages/amboseli#prices
  useEffect(() => {
    const open = () => {
      const id = window.location.hash.slice(1)
      if (tabs.some((t) => t.id === id)) setActive(id)
    }
    open()
    window.addEventListener("hashchange", open)
    return () => window.removeEventListener("hashchange", open)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const onKeyDown = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const i = tabs.findIndex((t) => t.id === active)
    const next = tabs[(i + step + tabs.length) % tabs.length].id
    setActive(next)
    refs.current[next]?.focus()
  }

  return (
    <div>
      <div role="tablist" aria-label="Trip details" onKeyDown={onKeyDown} className="no-scrollbar mb-9 flex overflow-x-auto pb-3">
        {tabs.map((t) => {
          const on = t.id === active
          return (
            <button
              key={t.id}
              ref={(el) => { refs.current[t.id] = el }}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={on}
              aria-controls={`panel-${t.id}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(t.id)}
              className={`relative -ml-px shrink-0 cursor-pointer whitespace-nowrap border border-orange-500 px-6 py-5 text-sm font-semibold transition-colors first:ml-0 first:rounded-l-[3px] last:rounded-r-[3px] sm:px-8 ${on ? "bg-orange-600 text-white" : "bg-white text-gray-900 hover:bg-orange-50"}`}
            >
              {t.label}
              {on && <span aria-hidden="true" className="absolute -bottom-[7px] left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-orange-600" />}
            </button>
          )
        })}
      </div>
      {tabs.map((t) => (
        <div key={t.id} role="tabpanel" id={`panel-${t.id}`} aria-labelledby={`tab-${t.id}`} hidden={t.id !== active}>{t.content}</div>
      ))}
    </div>
  )
}
