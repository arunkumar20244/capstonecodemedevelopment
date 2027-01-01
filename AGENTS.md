# Application Repository Guide

This is the standalone Task Manager application supplied as an input to the EPAM AI/Run CodeMie SDLC framework. The framework configuration is maintained separately.

## Commands

- Install: `npm ci`
- Start: `npm start`
- Build: `npm run build`
- End-to-end tests: `npm test`
- JUnit tests: `npm run test:junit`

Install Playwright Chromium with `npx playwright install chromium` when running browser tests on a new machine.

## Engineering rules

- Use parameterized SQL placeholders for all dynamic values.
- Validate request data on the server and return clear `400` responses for invalid input.
- Preserve existing user-facing behavior and stable DOM selectors used by the tests.
- Keep generated output, local databases, credentials, and environment files out of version control.
- Run the relevant tests and build before submitting changes; report exact commands and results.
- Require human review and merge; do not enable automatic pull request merging.
