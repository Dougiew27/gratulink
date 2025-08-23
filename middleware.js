import { NextResponse } from 'next/server'

export function middleware(req){
  const { pathname } = req.nextUrl
  if (!pathname.startsWith('/admin') && !pathname.startsWith('/api/admin')) return NextResponse.next()

  const auth = req.headers.get('authorization') || ''
  const b64 = auth.split(' ')[1] || ''
  const [user, pass] = Buffer.from(b64, 'base64').toString().split(':')
  const AU = process.env.ADMIN_USER
  const AP = process.env.ADMIN_PASS
  const ok = user===AU && pass===AP
  if (ok) return NextResponse.next()

  const res = new NextResponse('Authentication required', { status: 401 })
  res.headers.set('WWW-Authenticate', 'Basic realm="Admin Area"')
  return res
}

export const config = { matcher: ['/admin/:path*','/api/admin/:path*'] }
