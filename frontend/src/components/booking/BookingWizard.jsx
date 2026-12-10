"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "react-hot-toast"
import { ArrowLeft, ArrowRight, Minus, Plus } from "lucide-react"
import { estimate, formatRange, PRICING } from "@/lib/pricing"
import { durationLabel, isEastAfrica } from "@/lib/packages"
import { track } from "@/lib/track"
import { SITE } from "@/lib/site"
import PhoneField, { joinPhone } from "@/components/ui/PhoneField"
import NextSteps from "./NextSteps"

const API = (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/$/, "")
const STORAGE_KEY = "rw_quote_v1"
const MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000
const CUSTOM = "__custom"
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const STEPS = [
  { n: 1, name: "trip", title: "Your trip", subtitle: "Which trip, and when would you like to travel?" },
  { n: 2, name: "travellers", title: "Who's travelling", subtitle: "How many people, and where do you live?" },
  { n: 3, name: "budget", title: "Comfort level", subtitle: "Pick the kind of accommodation you prefer." },
  { n: 4, name: "estimate", title: "Your estimate", subtitle: "A guide price for your trip." },
  { n: 5, name: "contact", title: "Where should we send your quote?", subtitle: "We reply within 24 hours." },
]

const EMPTY = {
  packageSlug: "",
  customTrip: "",
  travelMonth: "",
  adults: 2,
  children: 0,
  residency: "",
  tier: "",
  fullName: "",
  email: "",
  phoneCode: "+254",
  phoneNumber: "",
  specialRequests: "",
}

function monthOptions(count = 18) {
  const now = new Date()
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() + i, 1)
    const value = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`
    return { value, label: d.toLocaleDateString("en-GB", { month: "long", year: "numeric" }) }
  })
}

function newClientId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID()
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
}

function titleFromSlug(slug) {
  return slug.replace(/[-_]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()).trim()
}

function Stepper({ label, value, min, max, onChange }) {
  return (
    <div>
      <span className="block text-gray-700 font-medium mb-2">{label}</span>
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label={`Fewer ${label.toLowerCase()}`}
          onClick={() => onChange(Math.max(min, value - 1))}
          className="w-11 h-11 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 disabled:opacity-40"
          disabled={value <= min}
        >
          <Minus size={18} />
        </button>
        <span className="w-10 text-center text-xl font-semibold" aria-live="polite">{value}</span>
        <button
          type="button"
          aria-label={`More ${label.toLowerCase()}`}
          onClick={() => onChange(Math.min(max, value + 1))}
          className="w-11 h-11 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 disabled:opacity-40"
          disabled={value >= max}
        >
          <Plus size={18} />
        </button>
      </div>
    </div>
  )
}

function ChoiceCard({ selected, onClick, title, text }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`text-left p-5 border-2 rounded-xl transition-colors ${
        selected ? "border-orange-500 bg-orange-50" : "border-gray-200 hover:border-orange-300"
      }`}
    >
      <span className="block font-semibold text-gray-900">{title}</span>
      {text && <span className="block text-sm text-gray-600 mt-1">{text}</span>}
    </button>
  )
}

export default function BookingWizard({ packages, initialPackage = "", initialResidency = "" }) {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [data, setData] = useState(EMPTY)
  const [clientId, setClientId] = useState("")
  const [error, setError] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [restored, setRestored] = useState(false)
  const lastSavedLead = useRef("")
  // Built after mount so the server and the browser never disagree about "this month"
  const months = useMemo(() => (restored ? monthOptions() : []), [restored])

  const bySlug = useMemo(() => Object.fromEntries(packages.map((p) => [p.slug, p])), [packages])
  const local = packages.filter(isEastAfrica)
  const abroad = packages.filter((p) => !isEastAfrica(p))
  const selected = data.packageSlug && data.packageSlug !== CUSTOM ? bySlug[data.packageSlug] : null
  const tripName = selected ? selected.name : data.customTrip.trim()

  // Restore saved progress, then apply ?package= and ?market= from the link
  useEffect(() => {
    let saved = null
    try {
      saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null")
      if (saved && Date.now() - (saved.savedAt || 0) > MAX_AGE_MS) saved = null
    } catch {}

    let next = { ...EMPTY, ...(saved?.data || {}) }
    let nextStep = saved?.step || 1
    if (initialPackage) {
      const changed = initialPackage !== next.packageSlug
      if (bySlug[initialPackage]) {
        next.packageSlug = initialPackage
      } else {
        // Link to a trip we don't sell as a package yet (e.g. "cruise-holiday")
        next.packageSlug = CUSTOM
        next.customTrip = titleFromSlug(initialPackage)
      }
      if (changed) nextStep = 1
    }
    if (initialResidency && !next.residency) next.residency = initialResidency

    setData(next)
    setStep(Math.min(Math.max(1, nextStep), 5))
    setClientId(saved?.clientId || newClientId())
    setRestored(true)

    if (!sessionStorage.getItem("rw_quote_started")) {
      sessionStorage.setItem("rw_quote_started", "1")
      track("quote_start", { package_slug: next.packageSlug || undefined, resumed: !!saved })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Save progress on every change
  useEffect(() => {
    if (!restored) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ data, step, clientId, savedAt: Date.now() }))
    } catch {}
  }, [data, step, clientId, restored])

  const est = useMemo(() => {
    if (!selected || !data.residency) return null
    const month = data.travelMonth && data.travelMonth !== "flexible" ? Number(data.travelMonth.split("-")[1]) : null
    return estimate(selected, {
      month,
      adults: data.adults,
      children: data.children,
      residency: data.residency,
      tier: data.tier || "midrange",
    })
  }, [selected, data.travelMonth, data.adults, data.children, data.residency, data.tier])

  // Analytics for each step shown
  useEffect(() => {
    if (!restored) return
    const s = STEPS[step - 1]
    track(`quote_step_${step}`, { step, step_name: s.name, package_slug: data.packageSlug || undefined })
    if (step === 4) {
      track("estimate_shown", {
        package_slug: data.packageSlug || undefined,
        currency: est?.currency,
        value: est ? Math.round((est.totalLow + est.totalHigh) / 2) : undefined,
        has_estimate: !!est,
      })
    }
    window.scrollTo({ top: 0, behavior: "smooth" })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, restored])

  const set = (field, value) => {
    setError("")
    setData((prev) => ({ ...prev, [field]: value }))
  }

  const leadPayload = () => ({
    clientId,
    email: data.email.trim(),
    fullName: data.fullName.trim() || undefined,
    phone: joinPhone(data.phoneCode, data.phoneNumber) || undefined,
    selectedPackage: tripName || undefined,
    packageSlug: selected?.slug,
    travelMonth: data.travelMonth || undefined,
    numberOfAdults: data.adults,
    numberOfChildren: data.children,
    residency: data.residency || undefined,
    budgetTier: data.tier || undefined,
    estimateLow: est?.low,
    estimateHigh: est?.high,
    estimateCurrency: est?.currency,
    lastStep: step,
  })

  // Keep the email (and anything else typed) even if the visitor never presses submit
  const saveLead = () => {
    if (!EMAIL_RE.test(data.email.trim()) || !clientId) return
    const payload = leadPayload()
    const key = JSON.stringify(payload)
    if (key === lastSavedLead.current) return
    lastSavedLead.current = key
    fetch(`${API}/api/leads`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: key,
      keepalive: true,
    }).catch(() => {})
  }

  const validate = () => {
    if (step === 1) {
      if (!data.packageSlug) return "Choose a trip, or pick “Something else” and describe it."
      if (data.packageSlug === CUSTOM && !data.customTrip.trim()) return "Tell us briefly what trip you have in mind."
      if (!data.travelMonth) return "Choose your travel month, or “I'm not sure yet”."
    }
    if (step === 2) {
      if (data.adults < 1) return "At least one adult must travel."
      if (!data.residency) return "Tell us if you are a Kenya resident or an international visitor."
    }
    if (step === 3 && !data.tier) return "Choose a comfort level."
    if (step === 5) {
      if (!data.fullName.trim()) return "Please enter your name."
      if (!EMAIL_RE.test(data.email.trim())) return "Please enter a valid email address."
      if (String(data.phoneNumber).replace(/\D/g, "").length < 6) return "Please enter your WhatsApp number."
    }
    return ""
  }

  const next = () => {
    const problem = validate()
    if (problem) return setError(problem)
    setStep((s) => Math.min(5, s + 1))
  }

  const back = () => {
    setError("")
    if (step > 1) return setStep((s) => s - 1)
    if (document.referrer && new URL(document.referrer).origin === window.location.origin) router.back()
    else router.push("/packages")
  }

  const submit = async (e) => {
    e.preventDefault()
    const problem = validate()
    if (problem) return setError(problem)
    saveLead()
    setSubmitting(true)
    try {
      const flexible = data.travelMonth === "flexible"
      const payload = {
        fullName: data.fullName.trim(),
        email: data.email.trim(),
        phone: joinPhone(data.phoneCode, data.phoneNumber),
        selectedPackage: tripName || "Custom trip",
        packageSlug: selected?.slug,
        numberOfAdults: data.adults,
        numberOfChildren: data.children,
        travelMonth: flexible ? "flexible" : data.travelMonth,
        residency: data.residency,
        budgetTier: data.tier,
        estimateLow: est?.low,
        estimateHigh: est?.high,
        estimateCurrency: est?.currency,
        specialRequests: [flexible ? "Travel month: not sure yet." : "", data.specialRequests.trim()].filter(Boolean).join(" ") || undefined,
        paymentPreference: "quote",
        leadId: clientId,
      }
      const res = await fetch(`${API}/api/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(json.error || json.message || "Could not send your request")

      const ref = json.booking?.bookingId || ""
      track("quote_submit", {
        package_slug: selected?.slug,
        currency: est?.currency,
        value: est ? Math.round((est.totalLow + est.totalHigh) / 2) : undefined,
      })
      try {
        localStorage.removeItem(STORAGE_KEY)
      } catch {}
      const qs = new URLSearchParams({ ref, trip: tripName || "your trip" })
      router.push(`/booking/thank-you?${qs.toString()}`)
    } catch (err) {
      console.error("Quote request failed:", err)
      toast.error("Sorry, we couldn't send your request. Please try again or message us on WhatsApp.")
      setSubmitting(false)
    }
  }

  const current = STEPS[step - 1]
  const residentLabel = data.residency === "resident" ? "Kenya resident" : "International visitor"

  return (
    <form onSubmit={submit} noValidate>
      {/* Progress */}
      <ol className="flex items-center mb-8" aria-label="Progress">
        {STEPS.map((s) => (
          <li key={s.n} className="flex items-center flex-1 last:flex-none">
            <span
              aria-current={s.n === step ? "step" : undefined}
              className={`w-9 h-9 shrink-0 rounded-full flex items-center justify-center text-sm font-semibold ${
                step >= s.n ? "bg-orange-500 text-white" : "bg-gray-200 text-gray-500"
              }`}
            >
              {s.n}
            </span>
            {s.n < 5 && <span className={`h-1 flex-1 mx-2 rounded ${step > s.n ? "bg-orange-500" : "bg-gray-200"}`} />}
          </li>
        ))}
      </ol>

      <p className="text-sm text-gray-500">Step {step} of 5</p>
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900">{current.title}</h2>
      <p className="text-gray-600 mb-8">{current.subtitle}</p>

      {step === 1 && (
        <div className="space-y-6">
          <div>
            <label htmlFor="trip" className="block text-gray-700 font-medium mb-2">Trip</label>
            <select
              id="trip"
              value={data.packageSlug}
              onChange={(e) => set("packageSlug", e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option value="">Choose a trip</option>
              {local.length > 0 && (
                <optgroup label="Kenya & Tanzania">
                  {local.map((p) => (
                    <option key={p.slug} value={p.slug}>{p.name} ({durationLabel(p)})</option>
                  ))}
                </optgroup>
              )}
              {abroad.length > 0 && (
                <optgroup label="Holidays abroad">
                  {abroad.map((p) => (
                    <option key={p.slug} value={p.slug}>{p.name} ({durationLabel(p)})</option>
                  ))}
                </optgroup>
              )}
              <option value={CUSTOM}>Something else / a custom trip</option>
            </select>
          </div>
          {data.packageSlug === CUSTOM && (
            <div>
              <label htmlFor="customTrip" className="block text-gray-700 font-medium mb-2">What trip do you have in mind?</label>
              <input
                id="customTrip"
                value={data.customTrip}
                onChange={(e) => set("customTrip", e.target.value)}
                placeholder="e.g. 5 days Masai Mara and Naivasha, or a cruise"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
          )}
          <div>
            <label htmlFor="travelMonth" className="block text-gray-700 font-medium mb-2">Travel month</label>
            <select
              id="travelMonth"
              value={data.travelMonth}
              onChange={(e) => set("travelMonth", e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option value="">Choose a month</option>
              {months.map((m) => (
                <option key={m.value} value={m.value}>{m.label}</option>
              ))}
              <option value="flexible">I&apos;m not sure yet</option>
            </select>
            <p className="text-sm text-gray-500 mt-1">
              Not sure when to go? See the <a href="/best-time-to-visit" className="underline">best time to visit</a>.
            </p>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-8">
          <div className="grid sm:grid-cols-2 gap-6">
            <Stepper label="Adults" value={data.adults} min={1} max={30} onChange={(v) => set("adults", v)} />
            <Stepper label="Children (under 12)" value={data.children} min={0} max={20} onChange={(v) => set("children", v)} />
          </div>
          <fieldset>
            <legend className="block text-gray-700 font-medium mb-3">Where do you live?</legend>
            <div className="grid sm:grid-cols-2 gap-4">
              <ChoiceCard
                selected={data.residency === "resident"}
                onClick={() => set("residency", "resident")}
                title="Kenya resident"
                text="Resident rates in KES. Pay by M-Pesa or card."
              />
              <ChoiceCard
                selected={data.residency === "non-resident"}
                onClick={() => set("residency", "non-resident")}
                title="International visitor"
                text="Non-resident rates in USD. Pay by card or Pesapal."
              />
            </div>
          </fieldset>
        </div>
      )}

      {step === 3 && (
        <fieldset>
          <legend className="sr-only">Comfort level</legend>
          <div className="grid sm:grid-cols-3 gap-4">
            {Object.entries(PRICING.TIERS).map(([key, t]) => (
              <ChoiceCard key={key} selected={data.tier === key} onClick={() => set("tier", key)} title={t.label} text={t.description} />
            ))}
          </div>
        </fieldset>
      )}

      {step === 4 && (
        <div className="space-y-6">
          <div className="rounded-2xl bg-orange-50 border border-orange-200 p-6">
            <p className="text-sm text-gray-600 mb-1">{tripName}</p>
            {est ? (
              <>
                <p className="text-3xl md:text-4xl font-bold text-gray-900">
                  About {formatRange(est.low, est.high, est.currency)}
                  <span className="text-lg font-medium text-gray-600"> per person</span>
                </p>
                <p className="text-gray-700 mt-2">
                  About {formatRange(est.totalLow, est.totalHigh, est.currency)} in total for {est.pax} traveller{est.pax > 1 ? "s" : ""}.
                </p>
              </>
            ) : (
              <p className="text-2xl font-bold text-gray-900">We&apos;ll price this trip for you</p>
            )}
            <ul className="text-sm text-gray-600 mt-4 space-y-1">
              <li>
                {data.adults} adult{data.adults > 1 ? "s" : ""}
                {data.children > 0 ? `, ${data.children} child${data.children > 1 ? "ren" : ""}` : ""} · {residentLabel} ·{" "}
                {PRICING.TIERS[data.tier]?.label}
              </li>
              <li>
                {data.travelMonth === "flexible" ? "Travel month not decided" : months.find((m) => m.value === data.travelMonth)?.label || data.travelMonth}
              </li>
            </ul>
            <p className="text-xs text-gray-500 mt-4">
              {est
                ? "This is a guide price. Your exact price depends on dates, availability and the lodges you choose. Children's rates are confirmed in your quote."
                : "Custom trips are priced by hand. Send us your details and we'll reply with options and prices."}
            </p>
          </div>
          {/* On large screens the same box is already in the sidebar */}
          <div className="lg:hidden">
            <NextSteps compact />
          </div>
        </div>
      )}

      {step === 5 && (
        <div className="space-y-6">
          <div>
            <label htmlFor="fullName" className="block text-gray-700 font-medium mb-2">Full name</label>
            <input
              id="fullName"
              autoComplete="name"
              value={data.fullName}
              onChange={(e) => set("fullName", e.target.value)}
              onBlur={saveLead}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-gray-700 font-medium mb-2">Email</label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={data.email}
              onChange={(e) => set("email", e.target.value)}
              onBlur={saveLead}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <PhoneField
            id="phone"
            label="WhatsApp number"
            code={data.phoneCode}
            number={data.phoneNumber}
            onCodeChange={(v) => set("phoneCode", v)}
            onNumberChange={(v) => set("phoneNumber", v)}
            onBlur={saveLead}
          />
          <div>
            <label htmlFor="specialRequests" className="block text-gray-700 font-medium mb-2">
              Anything else? <span className="font-normal text-gray-500">(optional)</span>
            </label>
            <textarea
              id="specialRequests"
              rows={4}
              value={data.specialRequests}
              onChange={(e) => set("specialRequests", e.target.value)}
              placeholder="Celebrations, dietary needs, exact dates if you know them…"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
            />
          </div>
          <p className="text-sm text-gray-500">{SITE.replyPromise} Nothing is charged now.</p>
        </div>
      )}

      {error && (
        <p role="alert" className="mt-6 text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
          {error}
        </p>
      )}

      <div className="flex justify-between gap-4 pt-8">
        <button
          type="button"
          onClick={back}
          className="flex items-center gap-2 px-6 py-3.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
        >
          <ArrowLeft size={18} />
          Back
        </button>
        {step < 5 ? (
          <button
            type="button"
            onClick={next}
            className="flex items-center gap-2 px-8 py-3.5 bg-orange-500 text-white rounded-lg font-semibold hover:bg-orange-600"
          >
            {step === 4 ? "Get my exact quote" : "Next"}
            <ArrowRight size={18} />
          </button>
        ) : (
          <button
            type="submit"
            disabled={submitting}
            className="px-8 py-3.5 rounded-lg font-semibold bg-gradient-to-r from-orange-500 to-orange-600 text-white hover:from-orange-600 hover:to-orange-700 disabled:opacity-60"
          >
            {submitting ? "Sending…" : "Send my quote request"}
          </button>
        )}
      </div>
    </form>
  )
}
