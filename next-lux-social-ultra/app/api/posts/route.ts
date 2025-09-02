import { NextResponse } from 'next/server'

export async function GET(req: Request) {
  // Return sample posts; replace with DB queries (Drizzle) in real app
  const items = [
    { id: '1', user: 'sara', caption: 'سلام دنیا' }
  ]
  return NextResponse.json({ items })
}

export async function POST(req: Request) {
  const body = await req.json().catch(()=>null)
  if (!body || !body.caption) return NextResponse.json({ error: 'caption required' }, { status: 400 })
  // stub: in real app insert into DB and return created post
  return NextResponse.json({ id: 'new-id', ...body }, { status: 201 })
}
