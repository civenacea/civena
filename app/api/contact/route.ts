import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { z } from 'zod'
import { inquiryTypes, siteConfig } from '@/lib/site'

const contactSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.').max(120),
  company: z.string().trim().max(120).optional().default(''),
  email: z.email('Please enter a valid email address.').max(254),
  country: z.string().trim().max(80).optional().default(''),
  inquiryType: z.enum(inquiryTypes),
  message: z.string().trim().min(20, 'Please share at least a short sentence or two.').max(5000),
  consent: z.literal(true),
  website: z.string().max(200).optional().default(''),
  loadedAt: z.number().optional(),
})

const WINDOW_MS = 10 * 60 * 1000
const MAX_REQUESTS = 5
const attempts = new Map<string, number[]>()

function isRateLimited(key: string) {
  const now = Date.now()
  if (attempts.size > 2000) attempts.clear()
  const recent = (attempts.get(key) ?? []).filter((time) => now - time < WINDOW_MS)
  recent.push(now)
  attempts.set(key, recent)
  return recent.length > MAX_REQUESTS
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export async function POST(request: Request) {
  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 })
  }

  const parsed = contactSchema.safeParse(payload)
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: 'Please review the highlighted fields and try again.' },
      { status: 400 },
    )
  }

  const data = parsed.data

  // Honeypot field and unrealistic submit timing are treated as spam without alerting the sender.
  if (data.website.trim().length > 0) return NextResponse.json({ ok: true })
  if (data.loadedAt && Date.now() - data.loadedAt < 800) return NextResponse.json({ ok: true })

  const forwarded = request.headers.get('x-forwarded-for') ?? ''
  const clientKey = forwarded.split(',')[0]?.trim() || 'anonymous'
  if (isRateLimited(clientKey)) {
    return NextResponse.json(
      { ok: false, error: 'Too many messages in a short period. Please try again a little later.' },
      { status: 429 },
    )
  }

  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.CONTACT_FROM_EMAIL
  const to = process.env.CONTACT_TO_EMAIL || siteConfig.email

  if (!apiKey || !from) {
    return NextResponse.json(
      {
        ok: false,
        code: 'not_configured',
        error: `Email delivery is not configured yet. Please write to us directly at ${siteConfig.email}.`,
      },
      { status: 503 },
    )
  }

  const plainText = [
    'New inquiry from the CIVENA ENERGY website',
    '',
    `Name: ${data.fullName}`,
    `Company: ${data.company || '—'}`,
    `Email: ${data.email}`,
    `Country / region: ${data.country || '—'}`,
    `Inquiry type: ${data.inquiryType}`,
    '',
    'Message:',
    data.message,
  ].join('\n')

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;color:#182631;line-height:1.6">
      <h2 style="margin:0 0 16px;color:#071827">New inquiry from the CIVENA ENERGY website</h2>
      <p style="margin:0 0 4px"><strong>Name:</strong> ${escapeHtml(data.fullName)}</p>
      <p style="margin:0 0 4px"><strong>Company:</strong> ${escapeHtml(data.company || '—')}</p>
      <p style="margin:0 0 4px"><strong>Email:</strong> ${escapeHtml(data.email)}</p>
      <p style="margin:0 0 4px"><strong>Country / region:</strong> ${escapeHtml(data.country || '—')}</p>
      <p style="margin:0 0 16px"><strong>Inquiry type:</strong> ${escapeHtml(data.inquiryType)}</p>
      <hr style="border:none;border-top:1px solid #dce2e5;margin:16px 0" />
      <p style="white-space:pre-wrap;margin:0">${escapeHtml(data.message)}</p>
    </div>
  `

  try {
    const resend = new Resend(apiKey)
    const { data: sent, error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: data.email,
      subject: `[${data.inquiryType}] Website inquiry from ${data.fullName}`,
      text: plainText,
      html,
    })

    if (error || !sent?.id) {
      return NextResponse.json(
        { ok: false, error: `We could not send your message right now. Please email ${siteConfig.email} directly.` },
        { status: 502 },
      )
    }

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json(
      { ok: false, error: `We could not send your message right now. Please email ${siteConfig.email} directly.` },
      { status: 500 },
    )
  }
}
