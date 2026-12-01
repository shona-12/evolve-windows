import { cookies } from "next/headers";
import type { ResultSetHeader } from "mysql2";
import { ADMIN_COOKIE_NAME, verifyAdminSession } from "@/lib/admin-auth";
import { getMySqlPool } from "@/lib/mysql";

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const cookieStore = await cookies();
  if (!verifyAdminSession(cookieStore.get(ADMIN_COOKIE_NAME)?.value)) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { id } = await params;
  if (!/^[1-9]\d{0,19}$/.test(id)) {
    return Response.json({ error: "Invalid enquiry ID." }, { status: 400 });
  }

  try {
    const [result] = await getMySqlPool().execute<ResultSetHeader>(
      "DELETE FROM enquiries WHERE id = ?",
      [id],
    );
    if (result.affectedRows !== 1) {
      return Response.json({ error: "Enquiry not found." }, { status: 404 });
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error(`Could not delete enquiry ${id}.`, error);
    return Response.json({ error: "Could not delete enquiry." }, { status: 503 });
  }
}
