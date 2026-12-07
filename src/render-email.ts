/**
 * Renders an email element tree to a complete HTML string (EPIC-MAIL-001.1).
 * Server-only: uses react-dom/server. Do NOT import from a "use client" module.
 *
 * react-dom/server is loaded with a dynamic import: Next's App Router build rejects a static
 * `import ... from "react-dom/server"` anywhere in the server module graph (server actions,
 * route handlers), which is where email.service.tsx lives.
 */
import type { ReactElement } from "react";

const DOCTYPE =
  '<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">';

export const renderEmailHtml = async (element: ReactElement): Promise<string> => {
  const { renderToStaticMarkup } = await import("react-dom/server");
  return DOCTYPE + renderToStaticMarkup(element);
};
