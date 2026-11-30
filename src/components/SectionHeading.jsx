import { Link } from 'react-router-dom'

function SectionHeading({ eyebrow, title, description, linkTo, linkLabel }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && (
          <span className="text-xs font-extrabold tracking-widest text-accent">{eyebrow}</span>
        )}
        <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">{title}</h2>
        {description && <p className="mt-2 max-w-xl text-sm leading-7 text-stone-400">{description}</p>}
      </div>
      {linkTo && (
        <Link
          to={linkTo}
          className="shrink-0 text-sm font-bold text-accent transition hover:text-accent-soft"
        >
          {linkLabel} ←
        </Link>
      )}
    </div>
  )
}

export default SectionHeading
