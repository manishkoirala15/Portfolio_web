interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

/**
 * Cloudflare Pages Function for POST /api/contact.
 * Automatically deployed by Cloudflare Pages alongside the static `out/` build.
 */
export async function onRequestPost(context: { request: Request }): Promise<Response> {
  try {
    const body = (await context.request.json()) as ContactPayload;
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const subject = body.subject?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (!name || !email || !subject || !message) {
      return Response.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return Response.json(
        { error: "Invalid email address." },
        { status: 400 }
      );
    }

    return Response.json(
      { ok: true, message: "Message received." },
      { status: 200 }
    );
  } catch {
    return Response.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
