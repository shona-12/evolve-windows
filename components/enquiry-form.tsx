"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { tamilNaduDistricts } from "@/lib/tamil-nadu-districts";

type SubmissionStatus = {
  type: "success" | "error";
  message: string;
};

export default function EnquiryForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isOtherCity, setIsOtherCity] = useState(false);
  const [status, setStatus] = useState<SubmissionStatus | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const selectedCity = formData.get("city");
    setIsSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          mobile: formData.get("mobile"),
          city: selectedCity === "Others" ? formData.get("otherCity") : selectedCity,
          website: formData.get("website"),
        }),
      });
      const result = (await response.json()) as {
        error?: string;
        message?: string;
        notificationSent?: boolean;
      };

      if (!response.ok) {
        throw new Error(result.error || "We couldn't send your enquiry. Please try again.");
      }

      form.reset();
      setIsOtherCity(false);
      setStatus({
        type: "success",
        message: result.message || "Thank you. Your enquiry has been received.",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: error instanceof Error ? error.message : "We couldn't send your enquiry. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      id="contact"
      onSubmit={handleSubmit}
      className="w-full max-w-[390px] bg-white p-6 shadow-[0_24px_70px_rgba(41,42,39,.28)] sm:p-8"
    >
      <p className="text-[10px] font-bold uppercase tracking-[.22em] text-[#9B8063]">Free consultation</p>
      <h2 className="mt-2 text-3xl font-medium text-[#292A27]">Request an Enquiry</h2>
      <p className="mt-2 text-sm leading-6 text-stone-500">Tell us about your project. Our team will contact you.</p>
      <div className="mt-6 space-y-3">
        <label className="block">
          <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-stone-500">Full Name</span>
          <input
            name="name"
            type="text"
            autoComplete="name"
            maxLength={100}
            required
            placeholder="Your name"
            className="h-14 w-full rounded-sm border border-stone-200 bg-[#FAFAF9] px-4 text-sm outline-none transition focus:border-amber-600 focus:ring-2 focus:ring-amber-100"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-stone-500">Email</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
            placeholder="you@example.com"
            className="h-14 w-full rounded-sm border border-stone-200 bg-[#FAFAF9] px-4 text-sm outline-none transition focus:border-amber-600 focus:ring-2 focus:ring-amber-100"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-stone-500">Mobile Number</span>
          <input
            name="mobile"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={30}
            required
            placeholder="+91 00000 00000"
            className="h-14 w-full rounded-sm border border-stone-200 bg-[#FAFAF9] px-4 text-sm outline-none transition focus:border-amber-600 focus:ring-2 focus:ring-amber-100"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-[10px] font-bold uppercase tracking-wider text-stone-500">City</span>
          <select
            name="city"
            required
            defaultValue=""
            onChange={(event) => setIsOtherCity(event.target.value === "Others")}
            className="h-12 w-full border border-stone-200 bg-[#FAFAF9] px-4 text-sm outline-none transition focus:border-[#9B8063]"
          >
            <option value="">Select your city</option>
            {tamilNaduDistricts.map((district) => (
              <option key={district} value={district}>{district}</option>
            ))}
          </select>
        </label>
        {isOtherCity && (
          <label className="block">
            <span className="mb-2 block text-[10px] font-bold uppercase tracking-wider text-stone-500">Enter your city</span>
            <input
              name="otherCity"
              type="text"
              autoComplete="address-level2"
              maxLength={100}
              required
              placeholder="Your city"
              className="h-12 w-full border border-stone-200 bg-[#FAFAF9] px-4 text-sm outline-none transition focus:border-[#9B8063]"
            />
          </label>
        )}
        <label aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
          Website
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-5 flex h-12 w-full items-center justify-center gap-2 bg-[#292A27] text-sm font-semibold text-white transition duration-300 hover:bg-[#9B8063] disabled:cursor-wait disabled:opacity-70"
      >
        {isSubmitting ? "Sending..." : "Submit Enquiry"}
        {!isSubmitting && <ArrowRight className="h-4 w-4" />}
      </button>
      {status && (
        <p
          role={status.type === "error" ? "alert" : "status"}
          aria-live={status.type === "error" ? "assertive" : "polite"}
          className={`mt-4 text-sm leading-5 ${status.type === "error" ? "text-red-700" : "text-green-800"}`}
        >
          {status.message}
        </p>
      )}
    </form>
  );
}
