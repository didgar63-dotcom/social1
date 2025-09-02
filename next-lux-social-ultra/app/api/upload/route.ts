import { NextResponse } from 'next/server'
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3'
import { v4 as uuidv4 } from 'uuid'

const R2_ACCESS_KEY = process.env.R2_ACCESS_KEY_ID
const R2_SECRET = process.env.R2_SECRET_ACCESS_KEY
const R2_ACCOUNT = process.env.R2_ACCOUNT_ID || ''
const R2_BUCKET = process.env.R2_BUCKET || ''
const R2_ENDPOINT = process.env.R2_ENDPOINT // e.g. https://<account>.r2.cloudflarestorage.com

if (!R2_ENDPOINT && process.env.R2_REGION) {
  // optional region-based endpoint composition if provided
}

const s3 = new S3Client({
  region: 'auto',
  credentials: {
    accessKeyId: R2_ACCESS_KEY || '',
    secretAccessKey: R2_SECRET || ''
  },
  endpoint: R2_ENDPOINT || undefined,
  forcePathStyle: false
})

export async function POST(req: Request) {
  /**
   * Expects JSON:
   * { filename: 'photo.jpg', mime: 'image/jpeg', base64: 'data...' }
   */
  const body = await req.json().catch(()=>null)
  if (!body || !body.base64 || !body.filename) return NextResponse.json({ error: 'invalid' }, { status: 400 })

  // parse base64 (allow data URI)
  const matches = body.base64.match(/^data:(.+);base64,(.+)$/)
  let mime = body.mime || 'application/octet-stream'
  let b64 = body.base64
  if (matches) {
    mime = matches[1]
    b64 = matches[2]
  }
  const buffer = Buffer.from(b64, 'base64')
  const key = `uploads/${uuidv4()}-${body.filename}`

  try {
    await s3.send(new PutObjectCommand({
      Bucket: R2_BUCKET,
      Key: key,
      Body: buffer,
      ContentType: mime,
      ACL: 'private' // R2 ignores ACL but kept for compatibility
    }))
    // Construct public URL pattern — for Cloudflare R2 with custom domain or account endpoint
    const fileUrl = (process.env.R2_PUBLIC_BASE || (process.env.R2_PUBLIC_URL)) || `${process.env.R2_PUBLIC_ORIGIN || ''}/${key}`
    // For many setups, user will configure a CDN or custom domain mapping to the R2 bucket.
    return NextResponse.json({ ok: true, key, url: fileUrl })
  } catch (err) {
    console.error('R2 upload error', err)
    return NextResponse.json({ error: 'upload_failed' }, { status: 500 })
  }
}
