'use client'
import { useState } from 'react'

export default function SignInPage() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  async function onSubmit(e:any) {
    e.preventDefault()
    // MVP: stub — in real app call /api/auth/magiclink
    setSent(true)
  }

  return (
    <div style={{maxWidth:480}}>
      <h2>ورود با ایمیل (Magic Link)</h2>
      <form onSubmit={onSubmit}>
        <input placeholder="ایمیل" value={email} onChange={e=>setEmail(e.target.value)} style={{width:'100%', padding:10, borderRadius:8, marginTop:8}} />
        <button style={{marginTop:10, padding:'8px 14px', borderRadius:8}}>ارسال لینک</button>
      </form>
      {sent && <p style={{marginTop:8}}>لینک ورود (شبیه‌سازی) ارسال شد — در نسخهٔ کامل وصل می‌شود به ایمیل.</p>}
    </div>
  )
}
