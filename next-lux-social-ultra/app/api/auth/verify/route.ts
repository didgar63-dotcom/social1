import { NextResponse } from 'next/server'
import jwt from 'jsonwebtoken'
import { serialize } from 'cookie'

const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret'
const COOKIE_NAME = process.env.SESSION_COOKIE_NAME || 'next_lux_session'
const COOKIE_MAX_AGE = 60 * 60 * 24 * 7 // 7 days

export async function GET(req: Request) {
  const url = new URL(req.url)
  const token = url.searchParams.get('token')
  if (!token) return NextResponse.json({ error: 'token required' }, { status: 400 })

  try {
    const payload = jwt.verify(token, JWT_SECRET)
    // payload contains email
    const sessionToken = jwt.sign(payload, JWT_SECRET, { expiresIn: COOKIE_MAX_AGE })
    const cookie = serialize(COOKIE_NAME, sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: COOKIE_MAX_AGE,
      sameSite: 'lax'
    })
    const res = NextResponse.redirect(new URL('/', req.url))
    res.headers.set('Set-Cookie', cookie)
    return res
  } catch (err) {
    return NextResponse.json({ error: 'invalid_or_expired_token' }, { status: 401 })
  }
}
