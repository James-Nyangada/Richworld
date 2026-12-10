import { ArrowRight } from "lucide-react"

/** Two clear paths: Kenya residents (KES, M-Pesa) and international visitors (USD). */
export default function VisitorPaths() {
  const paths = [
    {
      title: "Kenya residents",
      text: "Resident rates in KES for safaris, beach breaks and holidays abroad. Pay by M-Pesa or card.",
      href: "/residents",
      cta: "See resident offers in KES",
      image: "/mombasa-beach-holiday-resort.png",
    },
    {
      title: "International visitors",
      text: "Kenya and Tanzania safaris and beach holidays, priced in USD per person. Pay by card or Pesapal.",
      href: "/packages?market=international",
      cta: "See safaris in USD",
      image: "/african-safari-landscape-with-elephants.png",
    },
  ]
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-reey text-4xl md:text-5xl text-red-700 mb-8">Where are you travelling from?</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {paths.map((p) => (
            <a key={p.title} href={p.href} className="group relative h-72 rounded-3xl overflow-hidden shadow-lg block">
              <img src={p.image} alt="" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/10" />
              <div className="absolute bottom-0 p-6 text-white">
                <h3 className="text-3xl font-bold mb-2">{p.title}</h3>
                <p className="text-white/90 mb-4 max-w-md">{p.text}</p>
                <span className="inline-flex items-center gap-2 bg-white text-gray-900 font-semibold px-5 py-2.5 rounded-lg">
                  {p.cta} <ArrowRight size={16} />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
