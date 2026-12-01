import { cookies } from "next/headers";
import { RowDataPacket } from "mysql2";
import { ADMIN_COOKIE_NAME, verifyAdminSession } from "@/lib/admin-auth";
import { getMySqlPool } from "@/lib/mysql";

type EnquiryRow = RowDataPacket & {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  location: string | null;
  created_at: Date;
  notification_status: "pending" | "sent" | "failed";
};

export async function GET() {
  const cookieStore = await cookies();
  if (!verifyAdminSession(cookieStore.get(ADMIN_COOKIE_NAME)?.value)) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const [rows] = await getMySqlPool().query<EnquiryRow[]>(
      `SELECT id, full_name, email, phone, location, created_at, notification_status
       FROM enquiries
       ORDER BY created_at DESC, id DESC`,
    );
    return Response.json({ enquiries: rows });
  } catch (error) {
    console.error("Could not load admin enquiries.", error);
    return Response.json({ error: "Could not load enquiries." }, { status: 503 });
  }
}
