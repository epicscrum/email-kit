/**
 * Literal brand tokens for HTML email (EPIC-MAIL-001, Subtask 001.1).
 *
 * Email clients (Outlook, Gmail app, ...) do not support CSS custom properties, so the app
 * variables in globals.css (hsl(var(--brand-primary)) etc.) cannot be used in a message body.
 * Every value here is the RESOLVED hex of the matching globals.css HSL token (light theme).
 * If a token changes in globals.css, update it here; the email shell test checks the shape.
 */
export const EMAIL_BRAND_TOKENS = {
  /** --brand-primary: 302 20% 44% */
  brandPrimary: "#875a85",
  /** --brand-secondary: 291 39% 36% */
  brandSecondary: "#753880",
  /** --brand-primary-foreground: 0 0% 100% */
  brandForeground: "#ffffff",
  /** --brand-border: 214.3 31.8% 91.4% */
  border: "#e2e8f0",
  /** --background: 210 40% 98% */
  pageBackground: "#f8fafc",
  /** Card surface behind the message body. */
  cardBackground: "#ffffff",
  /** --foreground: 224 71% 4% */
  textPrimary: "#030711",
  /** Muted copy (footers, captions); slate-500. */
  textMuted: "#64748b",
  /** --accent-emerald: 160 94% 21% */
  accentEmerald: "#036846",
  /** --accent-crimson: 348 83% 47% */
  accentCrimson: "#db143c",
} as const;
/** System font stack: web fonts (Manrope) are not reliably available in mail clients. */
export const EMAIL_FONT_STACK =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

/** Standard readable email width in px. */
export const EMAIL_CONTENT_WIDTH = 600;