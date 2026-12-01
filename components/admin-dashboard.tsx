"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Enquiry = {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  location: string | null;
  created_at: string;
  notification_status: "pending" | "sent" | "failed";
};

export default function AdminDashboard() {
  const router = useRouter();
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  async function loadEnquiries() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/admin/enquiries", { cache: "no-store" });
      const result = (await response.json()) as { enquiries?: Enquiry[]; error?: string };
      if (response.status === 401) {
        router.push("/admin/login");
        router.refresh();
        return;
      }
      if (!response.ok) throw new Error(result.error || "Could not load enquiries.");
      setEnquiries(result.enquiries || []);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Could not load enquiries.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadEnquiries();
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  async function deleteEnquiry(enquiry: Enquiry) {
    if (!window.confirm(`Remove the enquiry from ${enquiry.full_name}? This cannot be undone.`)) {
      return;
    }

    setError("");
    setDeletingId(enquiry.id);
    try {
      const response = await fetch(`/api/admin/enquiries/${enquiry.id}`, {
        method: "DELETE",
      });
      const result = (await response.json()) as { error?: string };
      if (response.status === 401) {
        router.push("/admin/login");
        router.refresh();
        return;
      }
      if (!response.ok) throw new Error(result.error || "Could not remove enquiry.");
      setEnquiries((current) => current.filter((item) => item.id !== enquiry.id));
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Could not remove enquiry.");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <main className="min-h-screen bg-[#F4F1EC] text-[#292A27]">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#9B8063]">Evolve Windows</p>
            <h1 className="mt-1 text-2xl font-medium">Enquiry Admin</h1>
          </div>
          <button onClick={logout} className="border border-stone-300 px-4 py-2 text-sm font-semibold hover:bg-stone-100">
            Logout
          </button>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-5 py-8">
        <div className="mb-5 flex items-center justify-between">
          <p className="text-sm text-stone-600">{loading ? "Loading enquiries..." : `${enquiries.length} enquiries`}</p>
          <button onClick={loadEnquiries} className="bg-[#292A27] px-4 py-2 text-sm font-semibold text-white">
            Refresh
          </button>
        </div>

        {error && <p role="alert" className="mb-5 rounded-sm bg-red-50 p-4 text-sm text-red-700">{error}</p>}

        <div className="overflow-x-auto rounded-sm border border-stone-200 bg-white">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="border-b border-stone-200 bg-stone-50 text-xs uppercase tracking-wider text-stone-500">
              <tr>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Mobile</th>
                <th className="px-4 py-3">City</th>
                <th className="px-4 py-3">Received</th>
                <th className="px-4 py-3">Email Status</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {enquiries.map((enquiry) => (
                <tr key={enquiry.id} className="border-b border-stone-100 last:border-0">
                  <td className="px-4 py-4">{enquiry.id}</td>
                  <td className="px-4 py-4 font-medium">{enquiry.full_name}</td>
                  <td className="px-4 py-4"><a className="text-[#8A6948] hover:underline" href={`mailto:${enquiry.email}`}>{enquiry.email}</a></td>
                  <td className="px-4 py-4"><a className="hover:underline" href={`tel:${enquiry.phone}`}>{enquiry.phone}</a></td>
                  <td className="px-4 py-4">{enquiry.location || "-"}</td>
                  <td className="px-4 py-4">{new Date(enquiry.created_at).toLocaleString("en-IN")}</td>
                  <td className="px-4 py-4 capitalize">{enquiry.notification_status}</td>
                  <td className="px-4 py-4">
                    <button
                      type="button"
                      onClick={() => void deleteEnquiry(enquiry)}
                      disabled={deletingId !== null}
                      className="rounded-sm border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-50 disabled:cursor-wait disabled:opacity-50"
                    >
                      {deletingId === enquiry.id ? "Removing..." : "Remove"}
                    </button>
                  </td>
                </tr>
              ))}
              {!loading && enquiries.length === 0 && (
                <tr><td colSpan={8} className="px-4 py-10 text-center text-stone-500">No enquiries found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
