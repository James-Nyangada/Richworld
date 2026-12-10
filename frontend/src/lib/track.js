// Sends an event to Google Analytics 4 and Microsoft Clarity (whichever is loaded).
// Event names used on the site: package_view, quote_start, quote_step_1..5,
// estimate_shown, quote_submit, whatsapp_click, phone_click, email_click, scroll_75.
export function track(name, params = {}) {
  if (typeof window === "undefined") return
  try {
    if (typeof window.gtag === "function") window.gtag("event", name, params)
  } catch {}
  try {
    if (typeof window.clarity === "function") window.clarity("event", name)
  } catch {}
  // Kept for debugging and for tag managers; harmless when GA is not configured
  window.richworldEvents = window.richworldEvents || []
  window.richworldEvents.push({ name, params, at: Date.now() })
}
