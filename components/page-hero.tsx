import Image from 'next/image'
import type { ReactNode } from 'react'
import { Breadcrumbs } from '@/components/breadcrumbs'

type PageHeroProps = {
  eyebrow: string
  title: ReactNode
  description?: string
  image: string
  imageAlt: string
  breadcrumbs: { name: string; href: string }[]
  children?: ReactNode
  size?: 'default' | 'compact'
}

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  breadcrumbs,
  children,
  size = 'default',
}: PageHeroProps) {
  return (
    <section className="relative isolate flex overflow-hidden bg-navy text-background">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        quality={78}
        className="object-cover opacity-55"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/25" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/20 to-navy/60" aria-hidden="true" />
      <div
        className="absolute right-0 top-0 hidden h-full w-px bg-gradient-to-b from-transparent via-gold/40 to-transparent lg:block"
        aria-hidden="true"
      />

      <div
        className={`container-editorial relative flex w-full flex-col justify-end pb-14 pt-36 sm:pb-20 sm:pt-44 ${
          size === 'compact' ? 'min-h-[58vh]' : 'min-h-[66vh] sm:min-h-[72vh]'
        }`}
      >
        <Breadcrumbs items={breadcrumbs} tone="light" />
        <div className="mt-8 flex items-center gap-4">
          <span className="h-px w-10 bg-gold" aria-hidden="true" />
          <p className="eyebrow text-gold">{eyebrow}</p>
        </div>
        <h1 className="display-xl mt-5 max-w-5xl text-background">{title}</h1>
        {description && (
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-background/75 sm:text-lg">{description}</p>
        )}
        {children}
      </div>
    </section>
  )
}
