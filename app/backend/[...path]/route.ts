import { NextRequest, NextResponse } from "next/server";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const dynamic = "force-dynamic";

async function backendBaseUrl() {
  if (process.env.API_BASE_URL) return process.env.API_BASE_URL.replace(/\/$/, "");
  try {
    const env = await readFile(path.join(process.cwd(), "API", ".env"), "utf8");
    const port = env.match(/^PORT\s*=\s*([^\r\n#]+)/m)?.[1]?.trim() || "5000";
    return `http://127.0.0.1:${port}`;
  } catch {
    return "http://127.0.0.1:5000";
  }
}

async function handler(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  const { path: segments } = await context.params;
  const endpoint = segments.join("/");
  const cookieName = "gtz_api_token";
  if (endpoint === "api/v1/auth/logout") {
    const response = NextResponse.json({ success: true });
    response.cookies.set(cookieName, "", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/backend", maxAge: 0 });
    return response;
  }
  const upstreamUrl = `${await backendBaseUrl()}/${endpoint}${request.nextUrl.search}`;
  const headers = new Headers();
  const contentType = request.headers.get("content-type");
  if (contentType) headers.set("content-type", contentType);
  const token = request.cookies.get(cookieName)?.value;
  if (token) headers.set("authorization", `Bearer ${token}`);
  try {
    const upstream = await fetch(upstreamUrl, {
      method: request.method,
      headers,
      body: ["GET", "HEAD"].includes(request.method) ? undefined : await request.text(),
      cache: "no-store",
    });
    const body = await upstream.text();
    const response = new NextResponse(body, { status: upstream.status, headers: { "content-type": upstream.headers.get("content-type") || "application/json" } });
    if (endpoint === "api/v1/auth/login" && upstream.ok) {
      try {
        const payload = JSON.parse(body);
        response.cookies.set(cookieName, payload.token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/backend", maxAge: 60 * 60 * 8 });
        response.headers.set("content-type", "application/json");
        const loginResponse = NextResponse.json({ user: payload.user }, { status: upstream.status });
        loginResponse.cookies.set(cookieName, payload.token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/backend", maxAge: 60 * 60 * 8 });
        return loginResponse;
      } catch { /* relay malformed upstream responses for useful diagnostics */ }
    }
    if (upstream.status === 401) response.cookies.set(cookieName, "", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/backend", maxAge: 0 });
    return response;
  } catch {
    return NextResponse.json({ error: "ERP API is unavailable. Start the API server and verify API_BASE_URL." }, { status: 502 });
  }
}

export { handler as GET, handler as POST, handler as PUT, handler as DELETE };
