"use client"

import { useState } from "react"
import { CheckCircle2 } from "lucide-react"
import PhoneField, { joinPhone } from "@/components/ui/PhoneField"
import { SITE, whatsappLink } from "@/lib/site"
import { track } from "@/lib/track"

const API = (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/$/, "")
const EMPTY = { name: "", email: "", code: "+254", phone: "", travellers: 2, days: "", tier: "", message: "", consent: false }

/** Sends the message as a quote request, so it reaches the team's bookings inbox. */
export default function ContactForm() {
  const [data, setData] = useState(EMPTY)
  const [status, setStatus] = useState("idle") // idle | sending | sent | failed
  const [error, setError] = useState("")
  const set = (field) => (e) => setData((d) => ({ ...d, [field]: e.target.type === "checkbox" ? e.target.checked : e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    if (data.phone.replace(/\D/g, "").length < 6) return setError("Please enter your phone or WhatsApp number.")
    setError("")
    setStatus("sending")
    try {
      const res = await fetch(`${API}/api/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: data.name.trim(),
          email: data.email.trim(),
          phone: joinPhone(data.code, data.phone),
          selectedPackage: "Website contact form",
          numberOfAdults: Math.max(1, Number(data.travellers) || 1),
          numberOfChildren: 0,
          budgetTier: data.tier || undefined,
          specialRequests: [data.days && `Days / dates: ${data.days.trim()}.`, data.message.trim()].filter(Boolean).join(" "),
          paymentPreference: "quote",
        }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      track("contact_submit")
      setStatus("sent")
    } catch (err) {
      console.error("Contact form failed:", err)
      setStatus("failed")
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="bg-slate-50 p-10 text-center">
        <CheckCircle2 size={52} className="mx-auto mb-4 text-green-600" aria-hidden="true" />
        <h2 className="mb-2 text-2xl font-semibold text-gray-900">Thank you, we have your message</h2>
        <p className="text-gray-600">{SITE.replyPromise}</p>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2 [&>*]:min-w-0">
      <div>
        <label htmlFor="name" className="field-label">Full name *</label>
        <input id="name" required autoComplete="name" value={data.name} onChange={set("name")} placeholder="Your full name" className="field" />
      </div>
      <div>
        <label htmlFor="email" className="field-label">Email address *</label>
        <input id="email" type="email" required autoComplete="email" value={data.email} onChange={set("email")} placeholder="Your email address" className="field" />
      </div>
      <div className="sm:col-span-2">
        <PhoneField id="phone" label="Phone / WhatsApp *" code={data.code} number={data.phone} onCodeChange={(code) => setData((d) => ({ ...d, code }))} onNumberChange={(phone) => setData((d) => ({ ...d, phone }))} required />
      </div>
      <div>
        <label htmlFor="travellers" className="field-label">How many travellers?</label>
        <input id="travellers" type="number" min="1" max="200" value={data.travellers} onChange={set("travellers")} className="field" />
      </div>
      <div>
        <label htmlFor="days" className="field-label">How many days, and when?</label>
        <input id="days" value={data.days} onChange={set("days")} placeholder="e.g. 4 days in August" className="field" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="tier" className="field-label">Type of trip</label>
        <select id="tier" value={data.tier} onChange={set("tier")} className="field">
          <option value="">Not sure yet</option>
          <option value="budget">Budget</option>
          <option value="midrange">Mid-range</option>
          <option value="luxury">Luxury</option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className="field-label">Message *</label>
        <textarea id="message" required rows={5} value={data.message} onChange={set("message")} placeholder="Type your message here…" className="field" />
      </div>
      <label className="flex items-start gap-3 text-sm text-gray-600 sm:col-span-2">
        <input type="checkbox" required checked={data.consent} onChange={set("consent")} className="mt-1 h-4 w-4 accent-orange-600" />
        <span>I agree that Richworld Safaris stores these details to answer my enquiry. See the <a href="/privacy" className="underline">privacy policy</a>.</span>
      </label>
      {(error || status === "failed") && (
        <p role="alert" className="rounded-[3px] border border-red-200 bg-red-50 px-4 py-3 text-red-700 sm:col-span-2">
          {error || (
            <>Sorry, your message could not be sent. Please try again or{" "}
              <a href={whatsappLink(data.message || undefined)} target="_blank" rel="noopener noreferrer" className="font-semibold underline">send it on WhatsApp</a>.</>
          )}
        </p>
      )}
      <div className="sm:col-span-2"><button type="submit" disabled={status === "sending"} className="btn-primary">{status === "sending" ? "Sending…" : "Submit"}</button></div>
    </form>
  )
}
