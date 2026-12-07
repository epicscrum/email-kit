import * as React from "react";
import { describe, expect, it } from "vitest";
import {
  EmailCTA,
  EmailContainer,
  EmailFooter,
  EmailHeader,
  getContrastTextColor,
  isValidHexColor,
  safeEmailHref,
} from "../src/index";
import { renderEmailHtml } from "../src/render-email";

describe("@epicscrum/email-kit", () => {
  it("sanitizes unsafe email hrefs and computes WCAG contrast", () => {
    expect(safeEmailHref("https://epicscrum.dev/pay")).toBe("https://epicscrum.dev/pay");
    expect(safeEmailHref("javascript:alert(1)")).toBe("#");
    expect(isValidHexColor("#875a85")).toBe(true);
    expect(getContrastTextColor("#ffffff")).toBe("#030711");
    expect(getContrastTextColor("#030711")).toBe("#ffffff");
  });

  it("renders a complete XHTML email shell", async () => {
    const html = await renderEmailHtml(
      React.createElement(EmailContainer, {
        title: "Test Email",
        header: React.createElement(EmailHeader, { name: "EpicScrum" }),
        footer: React.createElement(EmailFooter, { lines: ["EpicScrum Ltd"] }),
        children: React.createElement(EmailCTA, { href: "https://epicscrum.dev", children: "Open" }),
      })
    );
    expect(html).toContain("<!DOCTYPE html");
    expect(html).toContain("EpicScrum");
    expect(html).toContain("https://epicscrum.dev");
  });
});
