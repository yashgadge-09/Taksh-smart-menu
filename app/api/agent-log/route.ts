export async function POST(req: Request) {
  try {
    const payload = await req.json()
    await fetch("http://127.0.0.1:7368/ingest/d34194fc-da68-4fcf-9cfa-cb082c8782b2", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Debug-Session-Id": "711132",
      },
      body: JSON.stringify(payload),
    })
  } catch {
    // swallow
  }

  return new Response(null, { status: 204 })
}
