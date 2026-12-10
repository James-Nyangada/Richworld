"use client"

import { useEffect, useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Trash2 } from "lucide-react"

const EMPTY = { title: "", subtitle: "", category: "", content: "" }

export default function BlogAdminPage() {
  const API = process.env.NEXT_PUBLIC_API_URL
  const [posts, setPosts] = useState([])
  const [packages, setPackages] = useState([])
  const [form, setForm] = useState(EMPTY)
  const [related, setRelated] = useState([])
  const [image, setImage] = useState(null)
  const [secondary, setSecondary] = useState(null)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState("")

  const load = async () => {
    const [b, p] = await Promise.all([fetch(`${API}/api/blogs`), fetch(`${API}/api/packages`)])
    setPosts(b.ok ? await b.json() : [])
    setPackages(p.ok ? await p.json() : [])
  }

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const submit = async (e) => {
    e.preventDefault()
    if (!image) return setMessage("Please choose a featured image.")
    setSaving(true)
    setMessage("")
    try {
      const fd = new FormData()
      Object.entries(form).forEach(([k, v]) => fd.append(k, v))
      fd.append("relatedPackages", JSON.stringify(related))
      fd.append("blogImage", image)
      if (secondary) fd.append("secondaryImage", secondary)
      const res = await fetch(`${API}/api/blogs`, { method: "POST", body: fd })
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).message || `Error ${res.status}`)
      setForm(EMPTY)
      setRelated([])
      setImage(null)
      setSecondary(null)
      e.target.reset()
      setMessage("Published. It appears on the website within 5 minutes.")
      load()
    } catch (err) {
      setMessage(`Could not publish: ${err.message}`)
    } finally {
      setSaving(false)
    }
  }

  const remove = async (id) => {
    if (!confirm("Delete this article?")) return
    await fetch(`${API}/api/blogs/${id}`, { method: "DELETE" })
    load()
  }

  const toggle = (slug) => setRelated((r) => (r.includes(slug) ? r.filter((s) => s !== slug) : [...r, slug]))

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Blog</h1>
          <p className="text-muted-foreground">Publish articles on the website and link them to packages.</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>New article</CardTitle>
            <CardDescription>Separate paragraphs with an empty line. Basic HTML (headings, lists, links) also works.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={submit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title *</Label>
                  <Input id="title" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Input id="category" placeholder="e.g. Masai Mara" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subtitle">Subtitle (shown on Google)</Label>
                <Input id="subtitle" value={form.subtitle} onChange={(e) => setForm({ ...form, subtitle: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="content">Article *</Label>
                <Textarea id="content" required className="min-h-[260px]" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="image">Featured image *</Label>
                  <Input id="image" type="file" accept="image/*" onChange={(e) => setImage(e.target.files?.[0] || null)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="secondary">Second image (optional)</Label>
                  <Input id="secondary" type="file" accept="image/*" onChange={(e) => setSecondary(e.target.files?.[0] || null)} />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Link to packages</Label>
                <div className="flex flex-wrap gap-2">
                  {packages.map((p) => (
                    <button
                      type="button"
                      key={p._id}
                      onClick={() => toggle(p.slug)}
                      className={`px-3 py-1.5 rounded-full border text-sm ${related.includes(p.slug) ? "bg-primary text-primary-foreground" : ""}`}
                    >
                      {p.name}
                    </button>
                  ))}
                </div>
              </div>
              {message && <p className="text-sm">{message}</p>}
              <Button type="submit" disabled={saving}>{saving ? "Publishing…" : "Publish"}</Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Published articles ({posts.length})</CardTitle>
          </CardHeader>
          <CardContent className="divide-y">
            {posts.map((post) => (
              <div key={post._id} className="flex items-center justify-between py-3 gap-4">
                <div>
                  <p className="font-medium">{post.title}</p>
                  <p className="text-sm text-muted-foreground">
                    /blog/{post.slug}
                    {post.relatedPackages?.length ? ` · linked to ${post.relatedPackages.length} package(s)` : ""}
                  </p>
                </div>
                <Button variant="outline" size="icon" aria-label="Delete" onClick={() => remove(post._id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
            {posts.length === 0 && <p className="text-muted-foreground">No articles yet.</p>}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
