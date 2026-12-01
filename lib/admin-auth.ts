import { createHmac, timingSafeEqual } from "node:crypto";

export const ADMIN_COOKIE_NAME = "evolve_admin_session";

function sign(value: string) {
  const secret = process.env.ADMIN_SESSION_SECRET?.trim();
  if (!secret) throw new Error("ADMIN_SESSION_SECRET is required");
  return createHmac("sha256", secret).update(value).digest("base64url");
}

export function createAdminSession(username: string) {
  const value = `${username}.${Math.floor(Date.now() / 1000) + 60 * 60 * 8}`;
  return `${value}.${sign(value)}`;
}

export function verifyAdminSession(session: string | undefined) {
  if (!session) return false;

  const parts = session.split(".");
  if (parts.length !== 3) return false;

  const username = parts[0];
  const expiresText = parts[1];
  const signature = parts[2];
  const value = `${username}.${expiresText}`;

  let validSignature: boolean;
  try {
    const expected = sign(value);
    const signatureBuffer = Buffer.from(signature);
    const expectedBuffer = Buffer.from(expected);
    validSignature =
      signatureBuffer.length === expectedBuffer.length &&
      timingSafeEqual(signatureBuffer, expectedBuffer);
  } catch {
    return false;
  }

  const expires = Number(expiresText);
  return (
    validSignature &&
    username === process.env.ADMIN_USERNAME?.trim() &&
    Number.isFinite(expires) &&
    expires > Math.floor(Date.now() / 1000)
  );
}

export function verifyAdminCredentials(username: string, password: string) {
  const expectedUsername = process.env.ADMIN_USERNAME?.trim();
  const expectedPassword = process.env.ADMIN_PASSWORD;
  if (!expectedUsername || !expectedPassword) return false;

  const usernameBuffer = Buffer.from(username);
  const passwordBuffer = Buffer.from(password);
  const expectedUsernameBuffer = Buffer.from(expectedUsername);
  const expectedPasswordBuffer = Buffer.from(expectedPassword);

  return (
    usernameBuffer.length === expectedUsernameBuffer.length &&
    passwordBuffer.length === expectedPasswordBuffer.length &&
    timingSafeEqual(usernameBuffer, expectedUsernameBuffer) &&
    timingSafeEqual(passwordBuffer, expectedPasswordBuffer)
  );
}
