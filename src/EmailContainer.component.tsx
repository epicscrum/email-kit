/**
 * EmailContainer: outer document shell for every transactional email (EPIC-MAIL-001.1).
 *
 * SERVER-ONLY CONTRACT (C1 / C56): no "use client", no hooks, no browser APIs, and no import
 * from any client module. Styling is inline and table-based so it survives Outlook and Gmail.
 */
import type { ReactNode } from "react";
import {
  EMAIL_BRAND_TOKENS as T,
  EMAIL_CONTENT_WIDTH,
  EMAIL_FONT_STACK,
} from "./tokens.js";

export interface EmailContainerProps {
  /** Document title (shown by some clients). */
  title: string;
  /** Inbox preview text; rendered hidden at the top of the body. */
  preview?: string;
  header?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
}

export function EmailContainer({ title, preview, header, footer, children }: EmailContainerProps) {
  return (
    <html lang="en">
      {/* eslint-disable-next-line @next/next/no-head-element -- Raw HTML head required for standalone email markup */}
      <head>
        <meta httpEquiv="Content-Type" content="text/html; charset=UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="color-scheme" content="light dark" />
        <meta name="supported-color-schemes" content="light dark" />
        <title>{title}</title>
      </head>
      <body
        style={{
          margin: 0,
          padding: 0,
          backgroundColor: T.pageBackground,
          fontFamily: EMAIL_FONT_STACK,
          color: T.textPrimary,
        }}
      >
        {preview ? (
          <div style={{ display: "none", maxHeight: 0, overflow: "hidden", opacity: 0 }}>{preview}</div>
        ) : null}
        <table role="presentation" width="100%" cellPadding={0} cellSpacing={0} style={{ backgroundColor: T.pageBackground }}>
          <tbody>
            <tr>
              <td align="center" style={{ padding: "24px 12px" }}>
                <table
                  role="presentation"
                  width={EMAIL_CONTENT_WIDTH}
                  cellPadding={0}
                  cellSpacing={0}
                  style={{
                    width: "100%",
                    maxWidth: EMAIL_CONTENT_WIDTH,
                    backgroundColor: T.cardBackground,
                    border: "1px solid " + T.border,
                    borderRadius: 8,
                    overflow: "hidden",
                  }}
                >
                  <tbody>
                    {header ? (
                      <tr>
                        <td>{header}</td>
                      </tr>
                    ) : null}
                    <tr>
                      <td style={{ padding: "28px 32px", fontSize: 15, lineHeight: "24px" }}>{children}</td>
                    </tr>
                    {footer ? (
                      <tr>
                        <td>{footer}</td>
                      </tr>
                    ) : null}
                  </tbody>
                </table>
              </td>
            </tr>
          </tbody>
        </table>
      </body>
    </html>
  );
}
