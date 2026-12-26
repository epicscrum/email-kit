# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- `.gitattributes` and `CODEOWNERS` baseline for consistent line endings and review routing.
- Expanded `README.md` covering install, exports, and verification commands.

### Changed

- `package.json`: exposed `./package.json` via `exports` and enabled `publishConfig.provenance`.

## [1.0.1] - 2025-01-01

### Fixed

- Explicit ESM `.js` extensions on internal imports and a `dist` smoke check in `prepublishOnly`.

## [1.0.0]

### Added

- Initial release: email-client-safe React shell components (`EmailContainer`, `EmailHeader`,
  `EmailFooter`, `EmailCTA`), WCAG contrast and URL sanitisation helpers, and the
  `render-email` server HTML renderer.
