/**
 * EmailCTA: bulletproof call-to-action button (EPIC-MAIL-001.1). A table cell carries the
 * background colour so the button still shows in Outlook, which ignores padding on links.
 * Server-only, hook-free.
 */
import type { ReactNode } from "react";
import {
  EMAIL_BRAND_TOKENS as T,
  EMAIL_FONT_STACK,
} from "./tokens.js";
import {
  getContrastTextColor,
  isValidHexColor,
  safeEmailHref,
} from "./email-safe.helpers.js";

export interface EmailCTAProps {
  href: string;
  children: ReactNode;
  /** Primary (default) or secondary brand colour. */
  tone?: "primary" | "secondary";
  /** Brand color matching the organisation's accent color (Brand Sync). */
  brandColor?: string;
}

/** Outlook honours the legacy bgcolor attribute; React's td typings omit it, so spread it in. */
const legacyBgColor = (color: string) => ({ bgcolor: color }) as Record<string, string>;

export function EmailCTA({
  href,
  children,
  tone = "primary",
  brandColor,
}: EmailCTAProps) {
  const customBg =
    brandColor && isValidHexColor(brandColor) ? brandColor.trim() : undefined;
  // Secondary + custom colour: outlined, so it differs from the solid primary button.
  const outlineColor = tone === "secondary" ? customBg : undefined;
  const background = outlineColor
    ? T.cardBackground
    : (customBg ?? (tone === "secondary" ? T.brandSecondary : T.brandPrimary));
  const textColor = outlineColor ?? getContrastTextColor(background);
  return (
    <table role="presentation" cellPadding={0} cellSpacing={0} style={{ margin: "20px 0" }}>
      <tbody>
        <tr>
          <td
            {...legacyBgColor(background)}
            style={{
              backgroundColor: background,
              borderRadius: 6,
              ...(outlineColor ? { border: "1px solid " + outlineColor } : {}),
            }}
          >
            <a
              href={safeEmailHref(href)}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-block",
                padding: "12px 24px",
                color: textColor,
                fontFamily: EMAIL_FONT_STACK,
                fontSize: 15,
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              {children}
            </a>
          </td>
        </tr>
      </tbody>
    </table>
  );
}
