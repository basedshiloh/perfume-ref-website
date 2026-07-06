import { NextResponse } from "next/server";
import { resolveAffiliateUrl } from "@/lib/affiliateLinks";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ key: string }> }
) {
  const { key } = await params;
  const target = resolveAffiliateUrl(key);

  if (!target) {
    return NextResponse.redirect(new URL("/dupes", _request.url));
  }

  return NextResponse.redirect(target, { status: 302 });
}
