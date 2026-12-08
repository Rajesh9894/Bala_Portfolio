import Reveal from './Reveal'

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}) {
  const alignment =
    align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'

  return (
    <Reveal className={`${alignment} ${className}`}>
      {eyebrow ? (
        <span className="eyebrow">
          <span className="h-px w-6 bg-royal/50" aria-hidden="true" />
          {eyebrow}
        </span>
      ) : null}
      <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.6rem] lg:leading-[1.1]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-ink/65 dark:text-night-muted sm:text-lg">
          {description}
        </p>
      ) : null}
    </Reveal>
  )
}
