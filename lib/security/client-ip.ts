import type { NextRequest } from "next/server";

/**
 * Tells the API which visitor a request is for, so it can rate limit each
 * visitor separately. The API ignores the address without the shared secret,
 * which must match its Proxy__SharedSecret setting.
 *
 * Vercel overwrites these headers. On another host, make sure the reverse
 * proxy does too, or visitors can choose their own address.
 */
export function clientIpHeaders(
  request: NextRequest
): Record<string, string> {
  const secret = process.env.FOOTBALLSIM_PROXY_SECRET;

  const address =
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0];

  if (!secret || !address?.trim()) {
    return {};
  }

  return {
    "X-FootballSim-Proxy-Secret": secret,
    "X-FootballSim-Client-IP": address.trim(),
  };
}
