import {
	type CrevioWebhookEvent,
	verifyWebhook,
	WebhookVerificationError,
} from "@crevio/sdk";
import { SDKValidationError } from "@crevio/sdk/models/errors";

export const dynamic = "force-dynamic";

// Add a case per event type the endpoint subscribes to. `event.data.object` is the
// resource exactly as its GET endpoint returns it, and `event.id` is identical on
// every retry and redelivery, so dedupe on it before doing anything that must
// happen once (charging, fulfilling, emailing).
async function handleEvent(event: CrevioWebhookEvent): Promise<void> {
	switch (event.type) {
		default:
			return;
	}
}

export async function POST(request: Request) {
	const secret = process.env.CREVIO_WEBHOOK_SECRET;
	if (!secret) {
		return Response.json(
			{ error: "CREVIO_WEBHOOK_SECRET is not set" },
			{ status: 503 },
		);
	}

	let event: CrevioWebhookEvent;
	try {
		event = await verifyWebhook(await request.text(), request.headers, {
			secret,
		});
	} catch (error) {
		if (error instanceof WebhookVerificationError) {
			return Response.json({ error: "invalid signature" }, { status: 401 });
		}
		// A signed event whose body this SDK version cannot parse would fail every
		// redelivery too, so acknowledge it rather than have Crevio retry it for days.
		if (error instanceof SDKValidationError) {
			console.error("Unreadable Crevio webhook event", error);
			return new Response(null, { status: 204 });
		}
		throw error;
	}

	if (event.type !== "test") await handleEvent(event);

	return new Response(null, { status: 204 });
}
