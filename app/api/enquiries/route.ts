import { checkEnquiryRateLimit } from "@/lib/enquiry-rate-limit";
import { sendEnquiryNotification } from "@/lib/enquiry-email";
import {
  saveEnquiry,
  updateEnquiryNotificationStatus,
} from "@/lib/enquiry-store";
import { validateEnquiry } from "@/lib/enquiry-validation";

const MAX_BODY_BYTES = 4_096;

function getClientAddress(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const address = forwardedFor?.split(",")[0]?.trim();
  return address || request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return Response.json({ error: "Content-Type must be application/json." }, { status: 415 });
  }

  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (declaredLength > MAX_BODY_BYTES) {
    return Response.json({ error: "The enquiry is too large." }, { status: 413 });
  }

  const rateLimit = checkEnquiryRateLimit(getClientAddress(request));
  if (!rateLimit.allowed) {
    return Response.json(
      { error: "Too many enquiries. Please try again later." },
      {
        status: 429,
        headers: { "Retry-After": String(rateLimit.retryAfterSeconds) },
      },
    );
  }

  let body: unknown;
  try {
    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
      return Response.json({ error: "The enquiry is too large." }, { status: 413 });
    }
    body = JSON.parse(rawBody);
  } catch {
    return Response.json({ error: "Please submit a valid enquiry." }, { status: 400 });
  }

  if (
    body &&
    typeof body === "object" &&
    !Array.isArray(body) &&
    typeof (body as Record<string, unknown>).website === "string" &&
    ((body as Record<string, string>).website ?? "").trim()
  ) {
    return Response.json({ error: "Please submit a valid enquiry." }, { status: 400 });
  }

  const validation = validateEnquiry(body);
  if (!validation.success) {
    return Response.json({ error: validation.error }, { status: 400 });
  }

  let enquiryId: string;
  try {
    enquiryId = await saveEnquiry(validation.data);
  } catch (error) {
    console.error("Could not persist website enquiry.", error);
    return Response.json(
      { error: "We couldn't save your enquiry right now. Please try again shortly." },
      { status: 503 },
    );
  }

  try {
    await sendEnquiryNotification({ id: enquiryId, ...validation.data });
    try {
      await updateEnquiryNotificationStatus(enquiryId, "sent");
    } catch (error) {
      console.error("Enquiry email was sent but its status could not be updated.", error);
    }
    return Response.json({ success: true, notificationSent: true }, { status: 201 });
  } catch (error) {
    console.error(`Could not send email notification for enquiry ${enquiryId}.`, error);
    try {
      await updateEnquiryNotificationStatus(enquiryId, "failed");
    } catch (statusError) {
      console.error(`Could not update notification status for enquiry ${enquiryId}.`, statusError);
    }
    return Response.json(
      {
        success: true,
        notificationSent: false,
        message:
          "Your enquiry was saved, but we couldn't email the team. Please contact us by phone if your request is urgent.",
      },
      { status: 201 },
    );
  }
}
