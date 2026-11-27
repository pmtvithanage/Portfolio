function Section({ id, bordered = true, className = '', children }) {
  return (
    <section
      id={id}
      className={`flex min-h-[calc(100vh-var(--header-height))] flex-col justify-center scroll-mt-16 ${
        bordered ? 'border-t border-neutral-200 ' : ''
      }${className}`}
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-24 md:px-12">
        <div className="mx-auto w-full max-w-5xl">{children}</div>
      </div>
    </section>
  )
}

function SectionHeader({
  label,
  labelClassName = 'text-neutral-500',
  dividerClassName = 'bg-neutral-200',
  children,
}) {
  return (
    <div>
      <h2
        className={`text-xs font-semibold uppercase tracking-[0.25em] ${labelClassName}`}
      >
        {label}
      </h2>
      {children ? <div className="mt-4 max-w-2xl">{children}</div> : null}
      <div
        aria-hidden="true"
        className={`mt-8 h-px w-full ${dividerClassName}`}
      />
    </div>
  )
}

export { Section, SectionHeader }
