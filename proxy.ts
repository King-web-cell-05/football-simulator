import { NextRequest, NextResponse } from "next/server";

import { validateCsrfOrigin } from "@/lib/security/csrf";

// Rejects cross-site writes to every API route, including new ones.
export function proxy(request: NextRequest) {
  return validateCsrfOrigin(request) ?? NextResponse.next();
}

export const config = {
  matcher: "/api/:path*",
};
