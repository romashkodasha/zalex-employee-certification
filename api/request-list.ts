export async function GET() {
  const baseUrl = process.env.API_BASE_URL;
  const apiKey = process.env.API_KEY;

  if (!baseUrl || !apiKey) {
    return Response.json(
      { message: "API configuration is missing." },
      { status: 500 },
    );
  }

  try {
    const url = new URL("/request-list", baseUrl);

    url.searchParams.set("subscription-key", apiKey);

    const response = await fetch(url, {
      redirect: "error",
    });

    if (!response.ok) {
      return Response.json(
        { message: "Failed to fetch certificate requests." },
        { status: response.status },
      );
    }

    return Response.json(await response.json(), {
      headers: { "Cache-Control": "no-store" },
    });
  } catch {
    return Response.json(
      { message: "Unable to connect to the API." },
      { status: 502 },
    );
  }
}