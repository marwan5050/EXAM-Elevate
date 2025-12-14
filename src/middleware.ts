// import { NextRequest, NextResponse } from "next/server";



// export function middleware(request : NextRequest){

//   const tokenCookie = request.cookies.get('token');

//   if(request.nextUrl.pathname.startsWith('/dashboard')){

//     if(tokenCookie) return NextResponse.next();

//     return NextResponse.redirect(new URL('/login' , request.nextUrl.origin))
//   } 

//   return NextResponse.next();
// }

// export const config = {
//   matcher: [
//     /*
//      * Match all request paths except for the ones starting with:
//      * - api (API routes)
//      * - _next/static (static files)
//      * - _next/image (image optimization files)
//      * - favicon.ico (favicon file)
//      */
//     '/((?!api|_next/static|_next/image|favicon.ico).*)',
//   ],
// }    




import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

const authRoutes = ["/login"];
const protectedRoutes = ["^/dashboard.*$"];

export default async function middleware(request: NextRequest) {
  const token = await getToken({ req: request });

  if (protectedRoutes.some((route) => new RegExp(route).test(request.nextUrl.pathname))) {
    if (token) return NextResponse.next();

    const redirectUrl = new URL("/login", request.nextUrl.origin);

    redirectUrl.searchParams.set("callbackUrl", request.nextUrl.pathname);

    return NextResponse.redirect(redirectUrl);
  }

  if (authRoutes.includes(request.nextUrl.pathname)) {
    if (!token) return NextResponse.next();

    return NextResponse.redirect(new URL("/dashboard", request.nextUrl.origin));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes / Route Handlers)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
