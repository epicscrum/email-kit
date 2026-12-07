/**
 * EmailFooter: muted legal and sender lines at the bottom of the message (EPIC-MAIL-001.1).
 * Server-only, hook-free.
 */
import {
  EMAIL_BRAND_TOKENS as T,
  EMAIL_FONT_STACK,
} from "./tokens.js";

export interface EmailFooterProps {
  /** One line per entry: company name, address, why the recipient got this email. */
  lines: string[];
}

export function EmailFooter({ lines }: EmailFooterProps) {
  return (
    <table role="presentation" width="100%" cellPadding={0} cellSpacing={0} style={{ borderTop: "1px solid " + T.border }}>
      <tbody>
        <tr>
          <td style={{ padding: "16px 32px", fontFamily: EMAIL_FONT_STACK, fontSize: 12, lineHeight: "18px", color: T.textMuted }}>
            {lines.map((line, index) => (
              <div key={index}>{line}</div>
            ))}
          </td>
        </tr>
      </tbody>
    </table>
  );
}