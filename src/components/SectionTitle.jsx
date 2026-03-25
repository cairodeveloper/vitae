function SectionTitle({ label, title, description, align = 'center' }) {
  const alignment =
    align === 'left'
      ? 'mx-0 text-left'
      : 'mx-auto text-center'

  return (
    <div className={`section-heading mb-12 ${alignment}`}>
      {label ? <span className="eyebrow">{label}</span> : null}
      <h2 className="display-title text-4xl font-semibold md:text-5xl">{title}</h2>
      {description ? (
        <p className={align === 'left' ? 'max-w-2xl' : 'mx-auto max-w-2xl'}>
          {description}
        </p>
      ) : null}
    </div>
  )
}

export default SectionTitle
