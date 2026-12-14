"use client"

import { useEffect, useRef, useState } from "react"
import axios from "axios"
import { CheckCircle2, ImageIcon, Star, X } from "lucide-react"

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"
const MAX_BYTES = 10 * 1024 * 1024
const EMPTY = { name: "", email: "", packageName: "", rating: 0, title: "", comment: "" }

export default function ReviewForm({ packageNames }) {
  const [data, setData] = useState(EMPTY)
  const [images, setImages] = useState([])
  const [dragging, setDragging] = useState(false)
  const [status, setStatus] = useState("idle") // idle | sending | sent
  const [error, setError] = useState("")
  const picker = useRef(null)
  const previews = useRef([])
  previews.current = images
  const set = (field) => (e) => setData((d) => ({ ...d, [field]: e.target.value }))

  useEffect(() => () => previews.current.forEach((i) => URL.revokeObjectURL(i.preview)), [])

  const addImages = (files) => {
    const list = Array.from(files || []).filter((f) => f.type.startsWith("image/"))
    const tooBig = list.some((f) => f.size > MAX_BYTES)
    setError(tooBig ? "Photos must be 10 MB or smaller." : "")
    setImages((prev) => [...prev, ...list.filter((f) => f.size <= MAX_BYTES).map((file) => ({ id: `${file.name}-${file.size}-${Math.random()}`, file, preview: URL.createObjectURL(file) }))])
  }

  const removeImage = (image) => {
    URL.revokeObjectURL(image.preview)
    setImages((prev) => prev.filter((i) => i.id !== image.id))
  }

  const submit = async (e) => {
    e.preventDefault()
    if (!data.rating) return setError("Please choose a star rating.")
    setError("")
    setStatus("sending")
    try {
      const body = new FormData()
      Object.entries(data).forEach(([k, v]) => body.append(k, String(v)))
      images.forEach((i) => body.append("images", i.file)) // same field name as in Multer
      await axios.post(`${API}/api/testimonials`, body)
      setStatus("sent")
      setImages([])
    } catch (err) {
      console.error("Review could not be sent:", err.response?.data || err.message)
      setError("Sorry, your review could not be sent. Please try again in a moment.")
      setStatus("idle")
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="bg-slate-50 p-10 text-center">
        <CheckCircle2 size={52} className="mx-auto mb-4 text-green-600" aria-hidden="true" />
        <h3 className="mb-2 text-2xl font-semibold text-gray-900">Thank you for your review</h3>
        <p className="text-gray-600">We publish reviews after a quick check by our team.</p>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="grid gap-6 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className="field-label">Your name *</label>
        <input id="name" required autoComplete="name" value={data.name} onChange={set("name")} className="field" />
      </div>
      <div>
        <label htmlFor="email" className="field-label">Email * <span className="normal-case tracking-normal">(not published)</span></label>
        <input id="email" type="email" required autoComplete="email" value={data.email} onChange={set("email")} className="field" />
      </div>
      <div>
        <label htmlFor="packageName" className="field-label">Which trip? *</label>
        <select id="packageName" required value={data.packageName} onChange={set("packageName")} className="field">
          <option value="">Choose your trip</option>
          {packageNames.map((n) => <option key={n} value={n}>{n}</option>)}
          <option value="Custom trip">Another trip</option>
        </select>
      </div>
      <fieldset>
        <legend className="field-label">Your rating *</legend>
        <div className="flex gap-1 pt-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} type="button" aria-label={`${n} star${n > 1 ? "s" : ""}`} aria-pressed={data.rating === n} onClick={() => setData((d) => ({ ...d, rating: n }))} className="cursor-pointer p-1">
              <Star size={30} className={n <= data.rating ? "fill-current text-yellow-500" : "text-gray-300 hover:text-yellow-500"} />
            </button>
          ))}
        </div>
      </fieldset>
      <div className="sm:col-span-2">
        <label htmlFor="title" className="field-label">Title *</label>
        <input id="title" required maxLength={120} value={data.title} onChange={set("title")} placeholder="Sum up your trip in a few words" className="field" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="comment" className="field-label">Your review *</label>
        <textarea id="comment" required rows={6} value={data.comment} onChange={set("comment")} placeholder="What did you enjoy? What should other travellers know?" className="field" />
      </div>
      <div className="sm:col-span-2">
        <div
          onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => { e.preventDefault(); setDragging(false); addImages(e.dataTransfer.files) }}
          className={`border-2 border-dashed p-8 text-center ${dragging ? "border-orange-500 bg-orange-50" : "border-gray-300"}`}
        >
          <ImageIcon size={30} className="mx-auto mb-3 text-orange-600" aria-hidden="true" />
          <p className="mb-4 text-gray-600">Add your photos (optional, up to 10 MB each)</p>
          <button type="button" onClick={() => picker.current?.click()} className="btn-outline">Choose photos</button>
          <input ref={picker} type="file" multiple accept="image/*" aria-label="Choose photos" onChange={(e) => { addImages(e.target.files); e.target.value = "" }} className="hidden" />
        </div>
        {images.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-3">
            {images.map((img) => (
              <li key={img.id} className="relative">
                <img src={img.preview} alt={img.file.name} className="h-24 w-24 rounded-[3px] object-cover" />
                <button type="button" aria-label={`Remove ${img.file.name}`} onClick={() => removeImage(img)} className="absolute -right-2 -top-2 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-gray-900 text-white hover:bg-red-600"><X size={14} /></button>
              </li>
            ))}
          </ul>
        )}
      </div>
      {error && <p role="alert" className="rounded-[3px] border border-red-200 bg-red-50 px-4 py-3 text-red-700 sm:col-span-2">{error}</p>}
      <div className="sm:col-span-2"><button type="submit" disabled={status === "sending"} className="btn-primary">{status === "sending" ? "Sending…" : "Send my review"}</button></div>
    </form>
  )
}
