'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, CheckCircle2, ChevronDown, Loader2 } from 'lucide-react'
import { inquiryTypes, siteConfig } from '@/lib/site'
import { cn } from '@/lib/utils'

type FormValues = {
  fullName: string
  company: string
  email: string
  country: string
  inquiryType: string
  message: string
  consent: boolean
  website: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

const initialValues: FormValues = {
  fullName: '',
  company: '',
  email: '',
  country: '',
  inquiryType: '',
  message: '',
  consent: false,
  website: '',
}

const inputClass =
  'w-full border-0 border-b border-border bg-transparent px-0 py-3 font-sans text-base text-foreground placeholder:text-muted-foreground/55 transition-colors focus:border-gold focus:outline-none focus:ring-0 aria-[invalid=true]:border-destructive'

const labelClass = 'eyebrow block text-[0.65rem] text-muted-foreground'

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}
  if (values.fullName.trim().length < 2) errors.fullName = 'Please enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) errors.email = 'Please enter a valid email address.'
  if (!values.inquiryType) errors.inquiryType = 'Please select an inquiry type.'
  if (values.message.trim().length < 20) errors.message = 'Please share at least a short sentence or two.'
  if (!values.consent) errors.consent = 'Please confirm that we may use your details to respond.'
  return errors
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [serverMessage, setServerMessage] = useState('')
  const [needsEmailFallback, setNeedsEmailFallback] = useState(false)
  const loadedAt = useRef(0)

  useEffect(() => {
    loadedAt.current = Date.now()
  }, [])

  function update<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'submitting') return

    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      const firstKey = Object.keys(nextErrors)[0]
      const field = event.currentTarget.querySelector<HTMLElement>(`[name="${firstKey}"]`)
      field?.focus()
      return
    }

    setStatus('submitting')
    setServerMessage('')
    setNeedsEmailFallback(false)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, loadedAt: loadedAt.current }),
      })
      const result = (await response.json().catch(() => ({}))) as {
        ok?: boolean
        error?: string
        code?: string
      }

      if (response.ok && result.ok) {
        setStatus('success')
        return
      }

      setStatus('error')
      setNeedsEmailFallback(result.code === 'not_configured')
      setServerMessage(result.error || `We could not send your message. Please email ${siteConfig.email} directly.`)
    } catch {
      setStatus('error')
      setNeedsEmailFallback(true)
      setServerMessage(`We could not reach the server. Please email ${siteConfig.email} directly.`)
    }
  }

  if (status === 'success') {
    return (
      <div className="flex h-full flex-col justify-center border border-border bg-card p-8 sm:p-12" role="status">
        <CheckCircle2 className="h-10 w-10 text-gold-ink" aria-hidden="true" />
        <h2 className="display-md mt-6 text-foreground">Thank you — your message has been received.</h2>
        <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
          A member of our team will review your inquiry and respond as soon as possible, usually within two business days.
        </p>
        <button
          type="button"
          onClick={() => {
            setValues(initialValues)
            setStatus('idle')
            setServerMessage('')
          }}
          className="mt-8 inline-flex w-fit items-center gap-2 border border-navy px-6 py-3 font-sans text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-navy transition-colors hover:bg-navy hover:text-background"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="border border-border bg-card p-6 sm:p-10" aria-label="Contact form">
      <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className={labelClass}>
            Full name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            maxLength={120}
            value={values.fullName}
            onChange={(event) => update('fullName', event.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
            placeholder="Your name"
            className={inputClass}
          />
          {errors.fullName && (
            <p id="fullName-error" className="mt-2 text-xs text-destructive">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            Email address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            value={values.email}
            onChange={(event) => update('email', event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            placeholder="you@company.com"
            className={inputClass}
          />
          {errors.email && (
            <p id="email-error" className="mt-2 text-xs text-destructive">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="company" className={labelClass}>
            Organization <span className="normal-case tracking-normal">(optional)</span>
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            maxLength={120}
            value={values.company}
            onChange={(event) => update('company', event.target.value)}
            placeholder="Company or institution"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="country" className={labelClass}>
            Country or region <span className="normal-case tracking-normal">(optional)</span>
          </label>
          <input
            id="country"
            name="country"
            type="text"
            autoComplete="country-name"
            maxLength={80}
            value={values.country}
            onChange={(event) => update('country', event.target.value)}
            placeholder="Where are you based?"
            className={inputClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="inquiryType" className={labelClass}>
            Inquiry type *
          </label>
          <div className="relative">
            <select
              id="inquiryType"
              name="inquiryType"
              required
              value={values.inquiryType}
              onChange={(event) => update('inquiryType', event.target.value)}
              aria-invalid={Boolean(errors.inquiryType)}
              aria-describedby={errors.inquiryType ? 'inquiryType-error' : undefined}
              className={cn(inputClass, 'appearance-none bg-card pr-8')}
            >
              <option value="" disabled>
                Select a topic
              </option>
              {inquiryTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-1 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
          </div>
          {errors.inquiryType && (
            <p id="inquiryType-error" className="mt-2 text-xs text-destructive">
              {errors.inquiryType}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <div className="flex items-baseline justify-between gap-4">
            <label htmlFor="message" className={labelClass}>
              Message *
            </label>
            <span className="text-[0.68rem] text-muted-foreground/70">{values.message.length} / 5000</span>
          </div>
          <textarea
            id="message"
            name="message"
            required
            rows={6}
            maxLength={5000}
            value={values.message}
            onChange={(event) => update('message', event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'message-error' : undefined}
            placeholder="Tell us briefly what you would like to discuss."
            className={cn(inputClass, 'resize-y border border-border px-4 py-3 focus:border-gold')}
          />
          {errors.message && (
            <p id="message-error" className="mt-2 text-xs text-destructive">
              {errors.message}
            </p>
          )}
        </div>

        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Leave this field empty</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(event) => update('website', event.target.value)}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="consent" className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-muted-foreground">
            <input
              id="consent"
              name="consent"
              type="checkbox"
              checked={values.consent}
              onChange={(event) => update('consent', event.target.checked)}
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? 'consent-error' : undefined}
              className="mt-0.5 h-4 w-4 shrink-0 accent-gold"
            />
            <span>
              I agree that CIVENA ENERGY may store and use the information above to respond to my inquiry, as described in the{' '}
              <a href="/privacy-policy" className="text-foreground underline decoration-gold underline-offset-4">
                Privacy Policy
              </a>
              . *
            </span>
          </label>
          {errors.consent && (
            <p id="consent-error" className="mt-2 text-xs text-destructive">
              {errors.consent}
            </p>
          )}
        </div>
      </div>

      {status === 'error' && serverMessage && (
        <div role="alert" className="mt-7 border-l-2 border-destructive bg-destructive/5 px-4 py-3 text-sm leading-relaxed text-foreground">
          <p>{serverMessage}</p>
          {needsEmailFallback && (
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-2 inline-flex items-center gap-1.5 font-semibold text-gold-ink underline decoration-gold underline-offset-4"
            >
              Email {siteConfig.email}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      )}

      <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-xs leading-relaxed text-muted-foreground/80">
          Fields marked with * are required. We use your details only to respond to this inquiry.
        </p>
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex items-center justify-center gap-2 border border-gold bg-gold px-8 py-4 font-sans text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-navy transition-colors hover:bg-gold-soft disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending
            </>
          ) : (
            'Send Message'
          )}
        </button>
      </div>
    </form>
  )
}
