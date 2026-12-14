import { SITE } from "@/lib/site"
import PageHero from "@/components/layout/PageHero"

export const metadata = {
  title: "Privacy Policy",
  description: "How Richworld Safaris collects, uses and protects your personal data.",
  alternates: { canonical: "/privacy" },
}

const UPDATED = "9 December 2026"

function Section({ title, children }) {
  return (
    <section className="mb-8">
      <h2 className="text-xl font-bold text-gray-900 mb-3">{title}</h2>
      <div className="space-y-3 text-gray-700 leading-relaxed">{children}</div>
    </section>
  )
}

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy Policy" image="/photos/hero-elephants.webp" />
      <article className="mx-auto max-w-[832px] px-4 py-14">
        <p className="text-gray-500 mb-10">Last updated: {UPDATED}</p>

        <Section title="Who we are">
          <p>
            {SITE.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) is a tour operator based at {SITE.address.street}, {SITE.address.locality},{" "}
            {SITE.address.countryName}. This policy explains what personal data we collect through {SITE.url.replace(/^https?:\/\//, "")}, why we
            collect it and the choices you have. We handle personal data in line with the Kenya Data Protection Act, 2019.
          </p>
        </Section>

        <Section title="What we collect">
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Quote and booking requests:</strong> your name, email address, phone or WhatsApp number, the trip you are interested in,
              travel month or dates, number of travellers, whether you are a Kenya resident, your preferred comfort level and any message you add.
            </li>
            <li>
              <strong>Unfinished quote requests:</strong> when you type your email address in the quote form, we save it together with the
              answers you have given so far, even if you do not press &ldquo;Send&rdquo;. We do this so we can help you finish planning your trip.
              Your progress is also stored in your own browser so you can continue later.
            </li>
            <li>
              <strong>Contact form and reviews:</strong> your name, email address and the message or review you send us.
            </li>
            <li>
              <strong>Payments:</strong> card and M-Pesa payments are processed by our payment providers (Paystack and Pesapal). We do not see or
              store your full card details.
            </li>
            <li>
              <strong>Website usage:</strong> pages visited, clicks, scrolling, device and browser type and approximate location, collected with
              cookies and similar technologies (see below).
            </li>
          </ul>
        </Section>

        <Section title="How we use your data">
          <ul className="list-disc pl-6 space-y-2">
            <li>To prepare quotes, plan and book your trip, and contact you about it by email, phone or WhatsApp.</li>
            <li>To take deposits and payments and send confirmations and vouchers.</li>
            <li>To publish reviews you have agreed to share.</li>
            <li>To understand how visitors use the website and improve it.</li>
            <li>To meet our legal and accounting obligations.</li>
          </ul>
          <p>We do not sell your personal data.</p>
        </Section>

        <Section title="Cookies and analytics">
          <p>We use the following tools to measure and improve the website:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Google Analytics 4</strong> (Google LLC) to count visits and see which pages and buttons are used.
            </li>
            <li>
              <strong>Microsoft Clarity</strong> (Microsoft Corporation) to see how pages are used, including heatmaps and session recordings.
              Clarity masks the text you type into forms.
            </li>
            <li>
              <strong>Vercel Analytics</strong> for anonymous page-view statistics.
            </li>
          </ul>
          <p>
            You can block or delete cookies in your browser settings, or install the{" "}
            <a href="https://tools.google.com/dlpage/gaoptout" className="font-semibold text-gray-900 underline" target="_blank" rel="noopener noreferrer">
              Google Analytics opt-out add-on
            </a>
            . The website still works without these cookies.
          </p>
        </Section>

        <Section title="Who we share data with">
          <p>
            We share only what is needed with hotels, lodges, camps, transport and activity providers to run your trip; with our payment providers;
            with our email and hosting providers; and with authorities when the law requires it. Some of these providers are outside Kenya; where
            data leaves Kenya we rely on safeguards required by the Data Protection Act.
          </p>
        </Section>

        <Section title="How long we keep it">
          <p>
            We keep booking records for as long as the law requires for tax and accounting. Unfinished quote requests and enquiries that do not
            lead to a booking are deleted after 24 months.
          </p>
        </Section>

        <Section title="Your rights">
          <p>
            You can ask to see the personal data we hold about you, ask us to correct or delete it, object to its use for marketing, or withdraw
            your consent at any time. Email <a href={`mailto:${SITE.email}`} className="font-semibold text-gray-900 underline">{SITE.email}</a> and we will
            reply within 7 days. You can also complain to the Office of the Data Protection Commissioner (ODPC) in Kenya.
          </p>
        </Section>

        <Section title="Contact">
          <p>
            Questions about this policy: <a href={`mailto:${SITE.email}`} className="font-semibold text-gray-900 underline">{SITE.email}</a> or{" "}
            <a href={`tel:${SITE.phone}`} className="font-semibold text-gray-900 underline">{SITE.phoneDisplay}</a>.
          </p>
        </Section>
      </article>
    </>
  )
}
