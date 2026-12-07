/**
 * Pure helpers shared by the email shell components. No React, no browser APIs.
 */

const SAFE_PROTOCOLS = ["http:", "https:", "mailto:", "tel:"];

/**
 * Returns the href unchanged when it is an absolute http(s)/mailto/tel URL, otherwise "#".
 * Blocks javascript:, data: and relative URLs, which never resolve inside a mail client.
 */
export const safeEmailHref = (href: string | null | undefined): string => {
  if (typeof href !== "string") return "#";
  const trimmed = href.trim();
  try {
    const url = new URL(trimmed);
    return SAFE_PROTOCOLS.includes(url.protocol) ? trimmed : "#";
  } catch {
    return "#";
  }
};

/** Checks if a string is a valid 3- or 6-digit hex color with leading #. */
export const isValidHexColor = (hex: unknown): hex is string => {
  if (typeof hex !== "string") return false;
  return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(hex.trim());
};

/**
 * Calculates WCAG-aligned text contrast color (#ffffff vs #030711) for a background hex.
 * Uses the YIQ luminance formula standard across email clients.
 */
export const getContrastTextColor = (backgroundHex: string): string => {
  if (!isValidHexColor(backgroundHex)) return "#ffffff";
  const hex = backgroundHex.trim().replace(/^#/, "");
  const full = hex.length === 3 ? hex.split("").map((c) => c + c).join("") : hex;
  const r = parseInt(full.substring(0, 2), 16) || 0;
  const g = parseInt(full.substring(2, 4), 16) || 0;
  const b = parseInt(full.substring(4, 6), 16) || 0;
  const yiq = (r * 299 + g * 587 + b * 114) / 1000;
  return yiq >= 160 ? "#030711" : "#ffffff";
};
