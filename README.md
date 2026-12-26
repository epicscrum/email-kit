# @epicscrum/email-kit

Email-client-safe React building blocks for transactional HTML email, plus a server-side
renderer. Every component renders table-based layout and inline styles so output survives
Outlook, Gmail, and other clients that strip `<style>` blocks and CSS custom properties.

## Install

This package is unlisted (`"license": "UNLICENSED"`) and published for internal
`@epicscrum/*` consumers only. Pin an exact version — do not use a caret/tilde range:

```sh
npm install --save-exact @epicscrum/email-kit
```

### Peer dependencies

`react` and `react-dom` (`>=18.0.0`) are **peer dependencies**, not bundled dependencies.
The installing app must already provide them; email-kit renders against the host app's
React, it does not ship its own copy.

## Exports

The package has two independent entry points. Do not import across them — the split exists
because one half is browser/server-agnostic JSX and the other is server-only.

### `@epicscrum/email-kit` (`.`)

React components and pure helpers, safe to import from any module (server or client) that
assembles an email body:

- `EmailContainer` — outer `<html>`/`<body>` document shell (title, preview text, header,
  footer, content slot).
- `EmailHeader` — brand bar (`name`, optional `tagline`, optional `brandColor`).
- `EmailFooter` — muted legal/sender lines (`lines: string[]`).
- `EmailCTA` — bulletproof button (`href`, `tone: "primary" | "secondary"`, optional
  `brandColor`).
- `safeEmailHref`, `isValidHexColor`, `getContrastTextColor` — URL sanitisation and
  WCAG-contrast helpers used internally by the components above, also usable standalone.
- `EMAIL_BRAND_TOKENS`, `EMAIL_FONT_STACK`, `EMAIL_CONTENT_WIDTH` — literal brand/layout
  constants (email clients don't support CSS custom properties, so these are resolved hex
  values, not theme variables).

### `@epicscrum/email-kit/render` (`./render`)

- `renderEmailHtml(element: ReactElement): Promise<string>` — renders a React element tree
  (typically an `EmailContainer` tree) to a complete HTML document string via
  `react-dom/server`.

This entry point is **server-only**: it dynamically imports `react-dom/server` and must not
be imported from a `"use client"` module or any client bundle.

## Which entry point do I need?

See the [package selection guide](https://github.com/epicscrum/EpicScrum/blob/main/docs/package-selection-guide.md)
for how this package fits alongside other `@epicscrum/*` packages.

## Verification

Run these from the package root; all are expected to exit `0` before publishing:

```sh
npm run typecheck   # tsc --noEmit
npm test            # vitest run
npm run build       # emits dist/esm, dist/cjs, dist/types
npm run smoke       # imports the built dist/esm/index.js
```

`npm run prepublishOnly` runs all four in sequence and gates `npm publish`.
