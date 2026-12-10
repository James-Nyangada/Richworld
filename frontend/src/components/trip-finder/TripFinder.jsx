"use client"

import { useMemo, useState } from "react"
import { getDays, tripType } from "@/lib/packages"
import { fromPrice } from "@/lib/pricing"
import { track } from "@/lib/track"
import { SITE } from "@/lib/site"
import PackageCard from "@/components/packages/PackageCard"

const QUESTIONS = [
  {
    key: "type",
    title: "What kind of trip?",
    options: [
      { value: "safari", label: "Wildlife safari" },
      { value: "beach", label: "Beach holiday" },
      { value: "abroad", label: "Holiday abroad" },
      { value: "any", label: "Not sure yet" },
    ],
  },
  {
    key: "days",
    title: "How many days?",
    options: [
      { value: "short", label: "1–3 days" },
      { value: "mid", label: "4–7 days" },
      { value: "long", label: "8 days or more" },
      { value: "any", label: "Flexible" },
    ],
  },
  {
    key: "budget",
    title: "Budget per person?",
    options: [
      { value: "low", label: "Under KES 30,000 (≈ USD 230)" },
      { value: "mid", label: "KES 30,000 – 100,000" },
      { value: "high", label: "Over KES 100,000" },
      { value: "any", label: "Not sure" },
    ],
  },
  {
    key: "residency",
    title: "Where do you live?",
    options: [
      { value: "resident", label: "In Kenya" },
      { value: "non-resident", label: "Outside Kenya" },
    ],
  },
]

const DAY_RANGES = { short: [1, 3], mid: [4, 7], long: [8, 99] }
const BUDGETS = { low: [0, 29999], mid: [30000, 100000], high: [100001, Infinity] }

function score(pkg, answers) {
  let s = 0
  if (answers.type === "any" || tripType(pkg) === answers.type) s += 3
  const days = getDays(pkg)
  if (answers.days === "any" || !days) s += 1
  else if (days >= DAY_RANGES[answers.days][0] && days <= DAY_RANGES[answers.days][1]) s += 2
  const kes = fromPrice(pkg, "KES")
  if (answers.budget === "any" || !kes) s += 1
  else if (kes >= BUDGETS[answers.budget][0] && kes <= BUDGETS[answers.budget][1]) s += 2
  if (answers.residency === "non-resident" && tripType(pkg) === "abroad") s -= 3
  return s
}

export default function TripFinder({ packages }) {
  const [answers, setAnswers] = useState({})
  const [index, setIndex] = useState(0)
  const done = index >= QUESTIONS.length

  const results = useMemo(() => {
    if (!done) return []
    return [...packages]
      .map((p) => ({ p, s: score(p, answers) }))
      .sort((a, b) => b.s - a.s)
      .slice(0, 3)
      .map((r) => r.p)
  }, [done, answers, packages])

  const choose = (key, value) => {
    const next = { ...answers, [key]: value }
    setAnswers(next)
    if (index === 0) track("trip_finder_start")
    if (index + 1 >= QUESTIONS.length) track("trip_finder_complete", next)
    setIndex(index + 1)
  }

  if (done) {
    const currency = answers.residency === "resident" ? "KES" : "USD"
    const market = answers.residency === "resident" ? "resident" : "international"
    return (
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Your best matches</h2>
        {results.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {results.map((p) => (
              <PackageCard key={p.slug} pkg={p} currency={currency} />
            ))}
          </div>
        ) : (
          <p className="text-gray-700 mb-8">We&apos;ll design a trip for you. Tell us what you have in mind.</p>
        )}
        <div className="flex flex-col sm:flex-row gap-3">
          <a href={`/booking?market=${market}`} className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3.5 rounded-lg font-bold text-center">
            {SITE.cta}
          </a>
          <button
            type="button"
            onClick={() => {
              setAnswers({})
              setIndex(0)
            }}
            className="border border-gray-300 px-8 py-3.5 rounded-lg font-semibold"
          >
            Start again
          </button>
        </div>
      </div>
    )
  }

  const q = QUESTIONS[index]
  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-10">
      <p className="text-sm text-gray-500 mb-1">Question {index + 1} of {QUESTIONS.length}</p>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">{q.title}</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        {q.options.map((o) => (
          <button
            key={o.value}
            type="button"
            onClick={() => choose(q.key, o.value)}
            className="text-left p-5 border-2 border-gray-200 rounded-xl font-semibold text-gray-900 hover:border-orange-400 hover:bg-orange-50"
          >
            {o.label}
          </button>
        ))}
      </div>
      {index > 0 && (
        <button type="button" onClick={() => setIndex(index - 1)} className="mt-6 text-gray-600 underline">
          Back
        </button>
      )}
    </div>
  )
}
