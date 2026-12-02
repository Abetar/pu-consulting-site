import { NextRequest, NextResponse } from 'next/server';
export function middleware(request: NextRequest) { const p = request.nextUrl.pathname; if (p.startsWith('/proyectos/')) {
    if (/\.(jpe?g|png|webp)$/i.test(p))
        return new NextResponse(null, { status: 410, headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });
    return NextResponse.redirect(new URL('/obras', request.url), 308);
} if (/\.(jpe?g|png|webp)$/i.test(p) && p !== '/pu-consulting-logo-nobg.png' && p !== '/og-image.png' && !p.startsWith('/media/'))
    return new NextResponse(null, { status: 410, headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } }); return NextResponse.next(); }
export const config = { matcher: ['/proyectos/:path*', '/((?!_next|api|favicon.ico).*)'] };
