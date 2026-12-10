"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Plus, X } from "lucide-react"

export const EMPTY_RATE = { season: "", months: [], minPax: 2, maxPax: 4, tier: "midrange", residentKES: "", nonResidentUSD: "" }

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

/** "7,8,9" or "Jul, Aug" -> [7, 8] */
function parseMonths(text) {
  return String(text || "")
    .split(/[,\s]+/)
    .map((t) => {
      const n = Number(t)
      if (n >= 1 && n <= 12) return n
      const i = MONTHS.findIndex((m) => m.toLowerCase() === t.slice(0, 3).toLowerCase())
      return i >= 0 ? i + 1 : null
    })
    .filter(Boolean)
}

/** Clean values before saving (numbers as numbers, empty rows removed). */
export function normalizeExtras(v) {
  return {
    description: v.description || "",
    priceUSD: v.priceUSD === "" || v.priceUSD == null ? undefined : Number(v.priceUSD),
    days: v.days === "" || v.days == null ? undefined : Number(v.days),
    featured: !!v.featured,
    faqs: (v.faqs || []).filter((f) => f.question?.trim() && f.answer?.trim()),
    rates: (v.rates || [])
      .filter((r) => Number(r.residentKES) > 0 || Number(r.nonResidentUSD) > 0)
      .map((r) => ({
        season: r.season,
        months: Array.isArray(r.months) ? r.months : parseMonths(r.months),
        minPax: Number(r.minPax) || 1,
        maxPax: Number(r.maxPax) || 99,
        tier: r.tier || "midrange",
        residentKES: Number(r.residentKES) || undefined,
        nonResidentUSD: Number(r.nonResidentUSD) || undefined,
      })),
  }
}

/**
 * Website fields for a package: description, USD price, best-seller flag,
 * rate table (drives the price estimate and price tables) and FAQs.
 * `value` holds the fields, `onChange(nextValue)` receives the whole object.
 */
export function PackageExtrasFields({ value, onChange }) {
  const set = (field, v) => onChange({ ...value, [field]: v })
  const rates = value.rates || []
  const faqs = value.faqs || []
  const setRate = (i, field, v) => set("rates", rates.map((r, j) => (j === i ? { ...r, [field]: v } : r)))
  const setFaq = (i, field, v) => set("faqs", faqs.map((f, j) => (j === i ? { ...f, [field]: v } : f)))

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="extras-description">Short description (shown in the overview and on Google)</Label>
        <Textarea
          id="extras-description"
          value={value.description || ""}
          onChange={(e) => set("description", e.target.value)}
          placeholder="e.g. Three days in the Masai Mara with game drives in a 4x4 land cruiser."
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="extras-usd">International price from (USD per person)</Label>
          <Input id="extras-usd" type="number" min="0" value={value.priceUSD ?? ""} onChange={(e) => set("priceUSD", e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="extras-days">Number of days</Label>
          <Input id="extras-days" type="number" min="1" value={value.days ?? ""} onChange={(e) => set("days", e.target.value)} />
        </div>
        <label className="flex items-center gap-2 pt-7 text-sm font-medium">
          <input type="checkbox" checked={!!value.featured} onChange={(e) => set("featured", e.target.checked)} className="h-4 w-4" />
          Best seller (show first on the homepage)
        </label>
      </div>

      <div className="space-y-3">
        <div>
          <Label>Rate table (per person)</Label>
          <p className="text-sm text-muted-foreground">
            One row per season, group size and level. Months as numbers or names, e.g. &ldquo;7,8,9,10&rdquo; or &ldquo;Jul, Aug&rdquo;; leave empty for all year.
          </p>
        </div>
        {rates.map((r, i) => (
          <div key={i} className="grid grid-cols-2 md:grid-cols-8 gap-2 items-end border rounded-md p-3">
            <div className="col-span-2 md:col-span-2 space-y-1">
              <Label className="text-xs">Season</Label>
              <Input value={r.season} placeholder="High season" onChange={(e) => setRate(i, "season", e.target.value)} />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">Months</Label>
              <Input
                value={Array.isArray(r.months) ? r.months.join(",") : r.months}
                placeholder="7,8,9,10"
                onChange={(e) => setRate(i, "months", e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">From pax</Label>
              <Input type="number" min="1" value={r.minPax} onChange={(e) => setRate(i, "minPax", e.target.value)} />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">To pax</Label>
              <Input type="number" min="1" value={r.maxPax} onChange={(e) => setRate(i, "maxPax", e.target.value)} />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">Level</Label>
              <select value={r.tier} onChange={(e) => setRate(i, "tier", e.target.value)} className="h-9 w-full rounded-md border px-2 text-sm bg-background">
                <option value="budget">Budget</option>
                <option value="midrange">Mid-range</option>
                <option value="luxury">Luxury</option>
              </select>
            </div>
            <div className="space-y-1">
              <Label className="text-xs">Resident KES</Label>
              <Input type="number" min="0" value={r.residentKES ?? ""} onChange={(e) => setRate(i, "residentKES", e.target.value)} />
            </div>
            <div className="flex gap-2 items-end">
              <div className="space-y-1 flex-1">
                <Label className="text-xs">Intl. USD</Label>
                <Input type="number" min="0" value={r.nonResidentUSD ?? ""} onChange={(e) => setRate(i, "nonResidentUSD", e.target.value)} />
              </div>
              <Button type="button" variant="outline" size="icon" aria-label="Remove rate" onClick={() => set("rates", rates.filter((_, j) => j !== i))}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
        <Button type="button" variant="outline" onClick={() => set("rates", [...rates, { ...EMPTY_RATE }])}>
          <Plus className="h-4 w-4 mr-2" />
          Add rate
        </Button>
      </div>

      <div className="space-y-3">
        <Label>FAQs for this trip</Label>
        {faqs.map((f, i) => (
          <div key={i} className="border rounded-md p-3 space-y-2">
            <div className="flex gap-2">
              <Input value={f.question} placeholder="Question" onChange={(e) => setFaq(i, "question", e.target.value)} />
              <Button type="button" variant="outline" size="icon" aria-label="Remove FAQ" onClick={() => set("faqs", faqs.filter((_, j) => j !== i))}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            <Textarea value={f.answer} placeholder="Answer" onChange={(e) => setFaq(i, "answer", e.target.value)} />
          </div>
        ))}
        <Button type="button" variant="outline" onClick={() => set("faqs", [...faqs, { question: "", answer: "" }])}>
          <Plus className="h-4 w-4 mr-2" />
          Add FAQ
        </Button>
      </div>
    </div>
  )
}

/** Day-by-day plan editor (used in the edit dialog). */
export function ItineraryFields({ value, onChange }) {
  const days = value || []
  const setDay = (i, field, v) => onChange(days.map((d, j) => (j === i ? { ...d, [field]: v } : d)))
  return (
    <div className="space-y-3">
      <Label>Day-by-day plan</Label>
      {days.map((d, i) => (
        <div key={i} className="border rounded-md p-3 space-y-2">
          <div className="flex gap-2">
            <Input value={d.day || ""} placeholder={`Day ${i + 1}: title`} onChange={(e) => setDay(i, "day", e.target.value)} />
            <Button type="button" variant="outline" size="icon" aria-label="Remove day" onClick={() => onChange(days.filter((_, j) => j !== i))}>
              <X className="h-4 w-4" />
            </Button>
          </div>
          <Textarea value={d.plan || ""} placeholder="What happens on this day" onChange={(e) => setDay(i, "plan", e.target.value)} />
        </div>
      ))}
      <Button type="button" variant="outline" onClick={() => onChange([...days, { day: "", plan: "" }])}>
        <Plus className="h-4 w-4 mr-2" />
        Add day
      </Button>
    </div>
  )
}
