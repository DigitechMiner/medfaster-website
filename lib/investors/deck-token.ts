import { createHmac, timingSafeEqual } from "node:crypto";

// Short-lived signed links for the investor pitch deck. The website hands one
// out only after someone sends their name and email on the Investors page;
// the Files collection lets a request with a valid link read the file.

const LIFETIME_SECONDS = 60 * 60 * 24; // 24 hours

function sign(expires: number) {
  return createHmac("sha256", `${process.env.PAYLOAD_SECRET ?? ""}:investor-deck`).update(String(expires)).digest("base64url");
}

export function createDeckToken(now = Date.now()) {
  const expires = Math.floor(now / 1000) + LIFETIME_SECONDS;
  return `${expires}.${sign(expires)}`;
}

export function isValidDeckToken(token: string | null | undefined, now = Date.now()) {
  if (!token || !process.env.PAYLOAD_SECRET) return false;
  const [expiresText, signature] = token.split(".");
  const expires = Number(expiresText);
  if (!Number.isInteger(expires) || !signature || expires < Math.floor(now / 1000)) return false;
  const expected = Buffer.from(sign(expires));
  const given = Buffer.from(signature);
  return expected.length === given.length && timingSafeEqual(expected, given);
}
