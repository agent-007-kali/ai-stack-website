export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const assets = {
  "demo.mp4": { filename: "santa-voice-message-demo.mp4", type: "video/mp4" },
  "poster.jpg": { filename: "santa-voice-message-poster.jpg", type: "image/jpeg" },
} as const;

const closesAt = Date.parse("2026-12-25T00:00:00Z");
const origin = "https://r5epwssvacgiysjw.private.blob.vercel-storage.com/";

type RouteContext = { params: Promise<{ asset: string }> };

async function serve(request: Request, context: RouteContext) {
  const { asset } = await context.params;
  if (Date.now() >= closesAt || (asset !== "demo.mp4" && asset !== "poster.jpg")) {
    return new Response("Not found", { status: 404, headers: { "Cache-Control": "no-store" } });
  }

  const token = process.env.VERCEL_OIDC_TOKEN ?? process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) return new Response("Media unavailable", { status: 503 });
  const { filename, type } = assets[asset];
  const headers = new Headers({ Authorization: `Bearer ${token}` });
  const range = request.headers.get("range");
  if (range) {
    if (!/^bytes=(?:\d{1,12}-\d{0,12}|-\d{1,12})$/.test(range)) {
      return new Response(null, { status: 416 });
    }
    headers.set("Range", range);
  }

  try {
    const file = await fetch(new URL(filename, origin), {
      method: request.method,
      headers,
      cache: "no-store",
      redirect: "error",
      signal: request.signal,
    });
    if (file.status === 416) {
      return new Response(null, { status: 416, headers: { "Content-Range": file.headers.get("content-range") ?? "" } });
    }
    if (![200, 206].includes(file.status)) return new Response("Media unavailable", { status: 502 });
    const responseHeaders = new Headers({
      "Content-Type": type,
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      "X-Robots-Tag": "noindex, noarchive",
    });
    for (const key of ["accept-ranges", "content-range", "content-length"]) {
      const value = file.headers.get(key);
      if (value) responseHeaders.set(key, value);
    }
    return new Response(request.method === "HEAD" ? null : file.body, {
      status: file.status,
      headers: responseHeaders,
    });
  } catch {
    return new Response("Media unavailable", { status: 502 });
  }
}

export async function GET(request: Request, context: RouteContext) {
  return serve(request, context);
}

export async function HEAD(request: Request, context: RouteContext) {
  return serve(request, context);
}
