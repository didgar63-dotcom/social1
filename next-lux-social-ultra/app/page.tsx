import Link from 'next/link'

export default async function Home() {
  // For MVP we do server-side fetch stub
  const posts = [
    { id: '1', user: 'sara', text: 'سلام دنیا — پست نمونه', createdAt: '2025-09-01' }
  ]

  return (
    <div>
      <header style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h1>شبکهٔ لاکچری</h1>
        <nav>
          <Link href="/auth/sign-in">ورود</Link>
        </nav>
      </header>

      <section style={{marginTop:20}}>
        {posts.map(p => (
          <article key={p.id} style={{padding:16, borderRadius:16, boxShadow:'0 6px 18px rgba(0,0,0,0.06)', background:'#fff', marginBottom:12}}>
            <div style={{fontWeight:700}}>@{p.user}</div>
            <div style={{marginTop:8}}>{p.text}</div>
            <div style={{marginTop:12, fontSize:12, color:'#666'}}>{p.createdAt}</div>
          </article>
        ))}
      </section>
    </div>
  )
}
