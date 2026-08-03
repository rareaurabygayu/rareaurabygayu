import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(req: NextRequest) {
  // Only protect the /admin routes
  if (req.nextUrl.pathname.startsWith('/admin')) {
    const basicAuth = req.headers.get('authorization');

    if (basicAuth) {
      const authValue = basicAuth.split(' ')[1];
      // atob is available in edge runtime
      const [user, ...pwdParts] = atob(authValue).split(':');
      const pwd = pwdParts.join(':');

      if (user?.trim() === 'admin' && (pwd?.trim() === 'Rareaurabygau@848587' || pwd?.trim() === 'Rareaurabygayu@848587')) {
        return NextResponse.next();
      }
    }

    return new NextResponse('Auth required', {
      status: 401,
      headers: {
        'WWW-Authenticate': 'Basic realm="Secure Area"',
      },
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
