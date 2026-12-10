"use client"

import { useEffect, useState } from "react"
import Cookies from "js-cookie"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const TIERS = { budget: "Budget", midrange: "Mid-range", luxury: "Luxury" }

export default function LeadsPage() {
  const API = process.env.NEXT_PUBLIC_API_URL
  const [leads, setLeads] = useState([])
  const [filter, setFilter] = useState("partial")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      setError("")
      try {
        const qs = filter ? `?status=${filter}` : ""
        const res = await fetch(`${API}/api/leads${qs}`, {
          headers: { Authorization: `Bearer ${Cookies.get("token") || ""}` },
        })
        if (!res.ok) throw new Error(res.status === 401 ? "Please log in again." : `Error ${res.status}`)
        setLeads(await res.json())
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [API, filter])

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Website Leads</h1>
          <p className="text-muted-foreground">
            Visitors who typed their email in the quote form. &ldquo;Not sent&rdquo; leads left before pressing send: follow them up.
          </p>
        </div>
        <div className="flex gap-2">
          {[
            ["partial", "Not sent"],
            ["submitted", "Sent"],
            ["", "All"],
          ].map(([value, label]) => (
            <button
              key={label}
              onClick={() => setFilter(value)}
              className={`px-4 py-2 rounded-md border text-sm ${filter === value ? "bg-primary text-primary-foreground" : "bg-background"}`}
            >
              {label}
            </button>
          ))}
        </div>
        <Card>
          <CardHeader>
            <CardTitle>{leads.length} lead{leads.length === 1 ? "" : "s"}</CardTitle>
            <CardDescription>Newest activity first</CardDescription>
          </CardHeader>
          <CardContent>
            {error && <p className="text-red-600 mb-4">{error}</p>}
            {loading ? (
              <p className="text-muted-foreground">Loading…</p>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Last activity</TableHead>
                      <TableHead>Contact</TableHead>
                      <TableHead>Trip</TableHead>
                      <TableHead>Travellers</TableHead>
                      <TableHead>Estimate</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {leads.map((l) => (
                      <TableRow key={l._id}>
                        <TableCell className="whitespace-nowrap">{new Date(l.updatedAt).toLocaleString()}</TableCell>
                        <TableCell>
                          <div className="font-medium">{l.fullName || "—"}</div>
                          <a href={`mailto:${l.email}`} className="text-sm text-blue-600">{l.email}</a>
                          {l.phone && (
                            <div>
                              <a href={`https://wa.me/${l.phone.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="text-sm text-green-700">
                                {l.phone}
                              </a>
                            </div>
                          )}
                        </TableCell>
                        <TableCell>
                          <div>{l.selectedPackage || "—"}</div>
                          <div className="text-sm text-muted-foreground">{l.travelMonth === "flexible" ? "Month flexible" : l.travelMonth}</div>
                        </TableCell>
                        <TableCell>
                          {l.numberOfAdults ?? "?"} adults{l.numberOfChildren ? `, ${l.numberOfChildren} children` : ""}
                          <div className="text-sm text-muted-foreground">
                            {l.residency === "resident" ? "Kenya resident" : l.residency ? "International" : ""}
                            {l.budgetTier ? ` · ${TIERS[l.budgetTier] || l.budgetTier}` : ""}
                          </div>
                        </TableCell>
                        <TableCell className="whitespace-nowrap">
                          {l.estimateLow ? `${l.estimateCurrency} ${l.estimateLow.toLocaleString()}–${l.estimateHigh.toLocaleString()} pp` : "—"}
                        </TableCell>
                        <TableCell>
                          {l.status === "submitted" ? <Badge>Sent {l.bookingId}</Badge> : <Badge variant="secondary">Not sent (step {l.lastStep || "?"})</Badge>}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
