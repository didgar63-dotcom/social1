export default async function PostPage({ params }: { params: { id: string }}) {
  return (
    <div>
      <h2>پست {params.id}</h2>
      <p>محتوای پست نمونه — اینجا API واقعی قرار می‌گیرد.</p>
    </div>
  )
}
