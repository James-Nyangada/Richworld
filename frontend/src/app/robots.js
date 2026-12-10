import { absoluteUrl } from "@/lib/site"

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/booking/thank-you", "/payment/"],
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  }
}
