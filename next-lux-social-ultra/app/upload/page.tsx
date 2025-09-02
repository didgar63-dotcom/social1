'use client'
import { useState } from 'react'

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)
  const [urls, setUrls] = useState<string[]>([])
  const [error, setError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0])
    }
  }

  const handleUpload = async () => {
    if (!file) return
    setUploading(true)
    setError('')
    try {
      const reader = new FileReader()
      reader.readAsDataURL(file)
      reader.onload = async () => {
        const base64 = reader.result
        const res = await fetch('/api/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            filename: file.name,
            mime: file.type,
            base64
          })
        })
        const data = await res.json()
        if (data.ok && data.url) {
          setUrls(prev => [data.url, ...prev])
        } else {
          setError(data.error || 'Upload failed')
        }
        setUploading(false)
      }
    } catch (err) {
      setError('Upload failed')
      setUploading(false)
    }
  }

  return (
    <div style={{maxWidth:480}}>
      <h2>آپلود فایل</h2>
      <input type="file" onChange={handleChange} style={{marginTop:10}} />
      <button onClick={handleUpload} disabled={uploading} style={{marginTop:10, padding:'8px 12px', borderRadius:8}}>
        {uploading ? 'در حال آپلود...' : 'آپلود'}
      </button>
      {error && <p style={{color:'red'}}>{error}</p>}
      <div style={{marginTop:20}}>
        {urls.map((url,i)=>(
          <div key={i}><a href={url} target="_blank">{url}</a></div>
        ))}
      </div>
    </div>
  )
}
