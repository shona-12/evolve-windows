import type { ResultSetHeader } from "mysql2";
import type { EnquiryInput } from "@/lib/enquiry-validation";
import { getMySqlPool } from "@/lib/mysql";

type NotificationStatus = "pending" | "sent" | "failed";

export async function saveEnquiry(enquiry: EnquiryInput) {
  const [result] = await getMySqlPool().execute<ResultSetHeader>(
    `INSERT INTO enquiries (full_name, email, phone, location, notification_status)
     VALUES (?, ?, ?, ?, 'pending')`,
    [enquiry.name, enquiry.email, enquiry.mobile, enquiry.city],
  );
  if (result.affectedRows !== 1 || !result.insertId) {
    throw new Error("MySQL did not insert the enquiry");
  }
  return String(result.insertId);
}

export async function updateEnquiryNotificationStatus(
  id: string,
  notificationStatus: Exclude<NotificationStatus, "pending">,
) {
  const [result] = await getMySqlPool().execute<ResultSetHeader>(
    "UPDATE enquiries SET notification_status = ? WHERE id = ?",
    [notificationStatus, id],
  );
  if (result.affectedRows !== 1) {
    throw new Error(`Could not update notification status for enquiry ${id}`);
  }
}
