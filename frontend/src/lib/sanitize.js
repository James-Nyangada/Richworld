// Minimal HTML sanitiser for blog articles. It rebuilds every tag from an allow-list
// and drops all attributes except safe link targets, so scripts, event handlers and
// styles in stored content can never run.

const ALLOWED = new Set(["p", "br", "h2", "h3", "h4", "ul", "ol", "li", "strong", "b", "em", "i", "blockquote", "a"])

function escapeText(text) {
  return text.replace(/&(?!(?:[a-z]+|#\d+|#x[0-9a-f]+);)/gi, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
}

function escapeAttr(value) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
}

export function sanitizeHtml(input) {
  const html = String(input || "")
    // remove dangerous elements together with their content
    .replace(/<(script|style|iframe|object|embed|noscript|template|svg|math)[\s\S]*?<\/\1\s*>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "")

  let out = ""
  const re = /<\/?([a-z0-9]+)([^>]*)>/gi
  let last = 0
  let m
  while ((m = re.exec(html))) {
    out += escapeText(html.slice(last, m.index))
    last = re.lastIndex
    const tag = m[1].toLowerCase()
    if (!ALLOWED.has(tag)) continue
    const closing = m[0].startsWith("</")
    if (closing) {
      if (tag !== "br") out += `</${tag}>`
      continue
    }
    if (tag === "a") {
      const href = (m[2].match(/href\s*=\s*("([^"]*)"|'([^']*)'|([^\s>]+))/i) || [])
      const url = (href[2] ?? href[3] ?? href[4] ?? "").trim()
      if (/^(https?:\/\/|\/(?!\/)|mailto:|tel:)/i.test(url)) {
        const external = /^https?:\/\//i.test(url)
        out += `<a href="${escapeAttr(url)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ""}>`
      } else {
        out += "<a>"
      }
      continue
    }
    out += tag === "br" ? "<br />" : `<${tag}>`
  }
  out += escapeText(html.slice(last))
  return out
}

/** Plain text articles: turn blank-line separated paragraphs into <p> tags. */
export function articleHtml(content) {
  const text = String(content || "")
  if (/<\/?(p|h2|h3|ul|ol|br|strong|em)\b/i.test(text)) return sanitizeHtml(text)
  return text
    .split(/\n\s*\n/)
    .map((para) => para.trim())
    .filter(Boolean)
    .map((para) => `<p>${escapeText(para).replace(/\n/g, "<br />")}</p>`)
    .join("")
}

export function plainText(content, max = 160) {
  const text = String(content || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim()
  return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text
}
