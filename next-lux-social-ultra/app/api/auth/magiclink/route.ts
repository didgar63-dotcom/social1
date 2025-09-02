import { NextResponse } from 'next/server'
import jwt from 'jsonwebtoken'
import sendgrid from '@sendgrid/mail'

const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY || ''
const SENDGRID_FROM = process.env.SENDGRID_FROM || 'no-reply@your-app.vercel.app'
const APP_URL = process.env.NEXTAUTH_URL || process.env.APP_URL || 'http://localhost:3000'
const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret'

sendgrid.setApiKey(SENDGRID_API_KEY)

export async function POST(req: Request) {
  const { email } = await req.json().catch(()=>({}))
  if (!email) return NextResponse.json({ error: 'email required' }, { status: 400 })

  // create a short-lived token (15 minutes)
  const token = jwt.sign({ email }, JWT_SECRET, { expiresIn: '15m' })
  const verifyUrl = `${APP_URL}/api/auth/verify?token=${encodeURIComponent(token)}`

  // send email via SendGrid
  try {
    const msg = {
      to: email,
      from: SENDGRID_FROM,
      subject: 'Magic link — ورود به شبکهٔ لاکچری',
      text: `برای ورود روی لینک زیر کلیک کنید:

${verifyUrl}

این لینک تا 15 دقیقه معتبر است.`,
      html: `<p>برای ورود روی لینک زیر کلیک کنید:</p><p><a href="${verifyUrl}">${verifyUrl}</a></p><p>این لینک تا 15 دقیقه معتبر است.</p>`
    }
    await sendgrid.send(msg)
    console.log('Magic link sent to', email)
    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('SendGrid error', err)
    return NextResponse.json({ error: 'failed to send email' }, { status: 500 })
  }
}
