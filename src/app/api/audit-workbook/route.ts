import { AUDIT_WORKBOOK_GROUP, AUDIT_WORKBOOK_PDF } from "@/content/audit-workbook";
import { allow, field, isEmail, json, oneLine, readJson } from "@/lib/email/form-request";
import { emailConfigured, enquiryInbox, sendEmail } from "@/lib/email/send";
import { auditWorkbookDelivery, auditWorkbookListFailure } from "@/lib/email/templates";
import { addToMailerLite } from "@/lib/mailerlite";
import { absoluteUrl } from "@/lib/seo";

/**
 * POST /api/audit-workbook — the Audit workbook form. Emails the reader
 * the download link, then adds them to the "Audit Workbook" group in
 * MailerLite.
 *
 *   MAILERLITE_AUDIT_GROUP_ID  optional; without it the group is found by
 *                              name, and made on the first sign-up
 */
export async function POST(request: Request) {
  const body = await readJson(request);
  if (!body) return json(400, { error: "invalid" });

  // Honeypot: a field people never see. A filled one is a script.
  if (field(body, "website")) return json(200, { ok: true });

  const firstName = oneLine(field(body, "firstName"));
  const email = field(body, "email");
  if (!firstName || !isEmail(email) || body.consent !== true) {
    return json(400, { error: "invalid" });
  }

  if (!allow(request)) return json(429, { error: "busy" });
  if (!emailConfigured()) return json(503, { error: "unavailable" });

  // The email is the delivery, so a failure here is shown to the reader.
  try {
    await sendEmail({
      to: email,
      message: auditWorkbookDelivery({ firstName, pdfUrl: absoluteUrl(AUDIT_WORKBOOK_PDF) }),
    });
  } catch (error) {
    console.error("Audit workbook: the download email was not sent", error);
    return json(502, { error: "unavailable" });
  }

  // The list comes second: the reader already has what they asked for.
  try {
    await addToMailerLite({
      email,
      name: firstName,
      group: {
        id: process.env.MAILERLITE_AUDIT_GROUP_ID || undefined,
        name: AUDIT_WORKBOOK_GROUP,
        createIfMissing: true,
      },
    });
    console.log(`Audit workbook: sent to ${email}, added to ${AUDIT_WORKBOOK_GROUP}`);
  } catch (error) {
    const reason = error instanceof Error ? error.message : "MailerLite refused";
    console.error("Audit workbook: MailerLite add failed", error);
    const inbox = enquiryInbox();
    if (inbox) {
      try {
        await sendEmail({ to: inbox, replyTo: email, message: auditWorkbookListFailure({ firstName, email, reason }) });
      } catch (notifyError) {
        console.error("Audit workbook: the team was not told about the missed lead", notifyError);
      }
    }
  }

  return json(200, { ok: true });
}
