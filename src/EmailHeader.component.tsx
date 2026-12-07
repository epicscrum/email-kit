/**
 * EmailHeader: brand bar at the top of the message (EPIC-MAIL-001.1). Server-only, hook-free.
 */
import {
  EMAIL_BRAND_TOKENS as T,
  EMAIL_FONT_STACK,
} from "./tokens.js";
import {
  getContrastTextColor,
  isValidHexColor,
} from "./email-safe.helpers.js";

export interface EmailHeaderProps {
  /** Sender or product name shown in the bar. */
  name: string;
  tagline?: string;
  /** Brand color matching the organisation's accent color (Brand Sync). */
  brandColor?: string;
}

export function EmailHeader({ name, tagline, brandColor }: EmailHeaderProps) {
  const bg =
    brandColor && isValidHexColor(brandColor) ? brandColor.trim() : T.brandPrimary;
  const textColor = getContrastTextColor(bg);
  return (
    <table
      role="presentation"
      width="100%"
      cellPadding={0}
      cellSpacing={0}
      style={{ backgroundColor: bg }}
    >
      <tbody>
        <tr>
          <td
            {...{ bgcolor: bg }}
            style={{
              padding: "20px 32px",
              color: textColor,
              fontFamily: EMAIL_FONT_STACK,
            }}
          >
            <div style={{ fontSize: 20, fontWeight: 700, lineHeight: "26px", color: textColor }}>
              {name}
            </div>
            {tagline ? (
              <div style={{ fontSize: 13, lineHeight: "18px", opacity: 0.9, color: textColor }}>
                {tagline}
              </div>
            ) : null}
          </td>
        </tr>
      </tbody>
    </table>
  );
}
