import { NextResponse } from "next/server";
import {
  createSessionToken,
  getCmsCookieOptions,
  isCmsAuthenticated,
  verifyAccessKey,
} from "@/lib/cms-auth";

export async function GET() {
  const authenticated = await isCmsAuthenticated();
  return NextResponse.json({ authenticated });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { accessKey?: unknown };
    const candidate = typeof body.accessKey === "string" ? body.accessKey : "";

    if (!candidate || !verifyAccessKey(candidate)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const token = createSessionToken();
    const cookieOpts = getCmsCookieOptions();
    const response = NextResponse.json({ ok: true });
    response.cookies.set(cookieOpts.name, token, {
      httpOnly: cookieOpts.httpOnly,
      sameSite: cookieOpts.sameSite,
      secure: cookieOpts.secure,
      path: cookieOpts.path,
      maxAge: cookieOpts.maxAge,
    });
    return response;
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

export async function DELETE() {
  const cookieOpts = getCmsCookieOptions();
  const response = NextResponse.json({ ok: true });
  response.cookies.set(cookieOpts.name, "", {
    httpOnly: cookieOpts.httpOnly,
    sameSite: cookieOpts.sameSite,
    secure: cookieOpts.secure,
    path: cookieOpts.path,
    maxAge: 0,
  });
  return response;
}
