import Reveal from './Reveal'

export default function SectionHeading({ index, label, title, subtitle }) {
  return (
    <Reveal className="text-center mb-14">
      <p className="eyebrow">
        <span className="text-teal-500">{index}</span> / {label}
      </p>
      <h2 className="section-title">{title}</h2>
      <span className="title-rule" aria-hidden="true" />
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </Reveal>
  )
}
