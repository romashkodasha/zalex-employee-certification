import { z } from "zod";

const requestSchema = z.object({
  address_to: z.string().trim().min(1),
  purpose: z.string().trim().min(1),
  issued_on: z.string().regex(/^\d{1,2}\/\d{1,2}\/\d{4}$/),
  employee_id: z.string().regex(/^\d+$/),
});

export async function POST(request: Request) {
  const baseUrl = process.env.API_BASE_URL;
  const apiKey = process.env.API_KEY;

  if (!baseUrl || !apiKey) {
    return Response.json(
      { message: "API configuration is missing." },
      { status: 500 },
    );
  }

  let data: unknown;

  try {
    data = await request.json();
  } catch {
    return Response.json({ message: "Invalid request body." }, { status: 400 });
  }

  const result = requestSchema.safeParse(data);

  if (!result.success) {
    return Response.json(
      { message: "Invalid certificate request." },
      { status: 400 },
    );
  }

  try {
    const url = new URL("/request-certificate", baseUrl);

    url.searchParams.set("subscription-key", apiKey);

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(result.data),
      redirect: "error",
    });

    if (!response.ok) {
      return Response.json(
        { message: "Certificate request failed." },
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
