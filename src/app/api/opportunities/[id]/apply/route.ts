import { apiInternalOrigin } from "@/lib/opportunities";

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  const length = Number(request.headers.get("content-length") || 0);
  if (length > 10_000) return Response.json({ message: "Application is too long" }, { status: 413 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ message: "Invalid application" }, { status: 400 });
  }

  const { id } = await context.params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) {
    return Response.json({ message: "Invalid opportunity" }, { status: 400 });
  }

  try {
    const response = await fetch(`${apiInternalOrigin()}/api/v1/public/opportunities/${id}/applications`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    const result = (await response.json().catch(() => ({}))) as { message?: string | string[] };
    if (!response.ok) {
      const message = Array.isArray(result.message) ? result.message.join(". ") : result.message;
      return Response.json(
        { message: message || "Could not submit application" },
        { status: [400, 409].includes(response.status) ? response.status : 503 },
      );
    }
    return Response.json({ ok: true });
  } catch {
    return Response.json({ message: "Could not submit application. Please try again later." }, { status: 503 });
  }
}
