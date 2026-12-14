/** Centred script heading with the short rule used across the site. Reey has long descenders, hence the gap. */
export default function SectionHeading({ eyebrow, title, light = false, id, as: Tag = "h2", className = "" }) {
  return (
    <div className={`text-center ${className}`}>
      {eyebrow && (
        <p className={`mb-4 text-xs font-bold uppercase tracking-wider ${light ? "text-white" : "text-gray-900"}`}>{eyebrow}</p>
      )}
      <Tag id={id} className={`text-balance px-2 font-reey text-[2rem] leading-[1.35] md:text-5xl md:leading-[1.35] ${light ? "text-white" : "text-red-700"}`}>
        {title}
      </Tag>
      <span aria-hidden="true" className={`mx-auto mt-9 block md:mt-12 h-0.5 w-20 ${light ? "bg-white" : "bg-orange-500"}`} />
    </div>
  )
}
