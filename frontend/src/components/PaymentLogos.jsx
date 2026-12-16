/** Accepted payment method logos on white chips. Server-safe. */
const PAYMENT_LOGOS = [
  { name: "Visa", src: "/payments/visa.svg", h: "h-3.5" },
  { name: "Mastercard", src: "/payments/mastercard.svg", h: "h-5" },
  { name: "Pesapal", src: "/payments/pesapal.png", h: "h-4" },
  { name: "M-PESA", src: "/payments/mpesa.svg", h: "h-8" },
]

export default function PaymentLogos({ className = "", chipClassName = "" }) {
  return (
    <ul className={`flex flex-wrap items-center gap-2.5 ${className}`} aria-label="Accepted payment methods">
      {PAYMENT_LOGOS.map(({ name, src, h }) => (
        <li key={name} className={`flex h-8 items-center rounded-[3px] bg-white px-3 ${chipClassName}`}>
          <img src={src} alt={name} loading="lazy" className={`${h} w-auto`} />
        </li>
      ))}
    </ul>
  )
}
