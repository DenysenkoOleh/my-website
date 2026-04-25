import { Resend } from 'resend'
import { NextRequest, NextResponse } from 'next/server'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null)

  if (!body) {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const { name, email, brief } = body as { name?: string; email?: string; brief?: string }

  if (!name?.trim() || !email?.trim() || !brief?.trim()) {
    return NextResponse.json({ error: 'Missing required fields: name, email, brief' }, { status: 400 })
  }

  await resend.emails.send({
    from: 'Techno Vikings Site <noreply@thetechnovikings.com>',
    to: 'oleh@thetechnovikings.com',
    replyTo: email,
    subject: `New project inquiry from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\nBrief:\n${brief}`,
  })

  return NextResponse.json({ ok: true, name })
}
