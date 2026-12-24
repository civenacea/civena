import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="relative flex min-h-[85vh] items-center overflow-hidden bg-navy pb-24 pt-40 text-background">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" aria-hidden="true" />
      <div
        className="pointer-events-none absolute right-[-6rem] top-1/2 hidden h-[420px] w-[420px] -translate-y-1/2 rotate-45 border border-background/[0.07] lg:block"
        aria-hidden="true"
      />
      <div className="container-editorial relative">
        <div className="flex items-center gap-3">
          <span className="h-px w-10 bg-gold" aria-hidden="true" />
          <p className="eyebrow text-gold">Error 404</p>
        </div>
        <h1 className="display-xl mt-5 max-w-3xl text-background">
          Beyond the <span className="text-gold">map</span>.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-background/70 sm:text-lg">
          The page you are looking for has moved, been renamed or never existed. Let us guide you back to familiar territory.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center border border-gold bg-gold px-8 py-4 font-sans text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-navy transition-colors hover:bg-gold-soft"
          >
            Back to Home
          </Link>
          <Link
            href="/insights"
            className="inline-flex items-center justify-center border border-background/30 px-8 py-4 font-sans text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-background transition-colors hover:border-gold hover:text-gold"
          >
            Explore Insights
          </Link>
        </div>
      </div>
    </section>
  )
}
