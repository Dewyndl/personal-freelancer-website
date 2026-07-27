import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return new NextResponse("Not found", { status: 404 });
  const authorization = request.headers.get("authorization");
  const expected = `Basic ${btoa(`admin:${password}`)}`;
  if (authorization === expected) return NextResponse.next();
  return new NextResponse("Authentication required", { status: 401, headers: { "WWW-Authenticate": 'Basic realm="Private admin"' } });
}

export const config = { matcher: "/admin/:path*" };
