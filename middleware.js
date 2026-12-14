import {NextResponse} from 'next/server';
import {COOKIE,read} from './lib/session';
export async function middleware(req){
  if(req.nextUrl.pathname.startsWith('/api/auth/')) return NextResponse.next();
  if(await read(req.cookies.get(COOKIE)?.value)) return NextResponse.next();
  if(req.nextUrl.pathname.startsWith('/api/')) return NextResponse.json({error:'Not signed in'},{status:401});
  return NextResponse.redirect(new URL('/login',req.url));
}
export const config={matcher:['/dashboard/:path*','/api/:path*']};
