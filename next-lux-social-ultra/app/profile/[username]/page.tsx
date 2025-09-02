import { notFound } from 'next/navigation'

export default async function ProfilePage({ params }: { params: { username: string }}) {
  const username = params.username
  // stub data
  if (!username) return notFound()
  const profile = { username, name: 'نام نمونه', bio: 'بیو نمونه' }

  return (
    <div>
      <h2>@{profile.username}</h2>
      <p>{profile.bio}</p>
    </div>
  )
}
