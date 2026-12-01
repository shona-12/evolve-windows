export type EnquiryInput = {
  name: string;
  email: string;
  mobile: string;
  city: string;
};

type ValidationResult =
  | { success: true; data: EnquiryInput }
  | { success: false; error: string };

export function validateEnquiry(input: unknown): ValidationResult {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { success: false, error: "Please submit a valid enquiry." };
  }

  const body = input as Record<string, unknown>;
  if (
    typeof body.name !== "string" ||
    typeof body.email !== "string" ||
    typeof body.mobile !== "string" ||
    typeof body.city !== "string"
  ) {
    return { success: false, error: "Please complete all enquiry fields." };
  }

  const name = body.name.trim();
  const email = body.email.trim();
  const mobile = body.mobile.trim();
  const city = body.city.trim();

  if (!name || !email || !mobile || !city) {
    return { success: false, error: "Please complete all enquiry fields." };
  }

  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { success: false, error: "Please enter a valid email address." };
  }

  if (
    name.length > 100 ||
    mobile.length > 30 ||
    city.length > 100 ||
    /[\u0000-\u001f\u007f]/.test(name + email + mobile + city)
  ) {
    return { success: false, error: "Please keep each field within its character limit." };
  }

  return {
    success: true,
    data: {
      name,
      email,
      mobile,
      city,
    },
  };
}
