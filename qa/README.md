# Website refresh QA

## Screenshots

| Viewport | Before | After |
| --- | --- | --- |
| 1440 px | [Desktop](before-1440.png) | [Desktop](after-1440.png) |
| 375 px | [Mobile](before-375.png) | [Mobile](after-375.png) |

## Mobile Lighthouse

Ran Lighthouse 13.8.0 using headless Chromium against a local static server. The linked rows include the full JSON reports.

| Page | Performance | Accessibility | Best practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| [`/`](lighthouse-home.json) | 100 | 100 | 100 | 100 |
| [`/gladhand.html`](lighthouse-gladhand.json) | 100 | 100 | 100 | 100 |
| [`/privacy.html`](lighthouse-privacy.json) | 100 | 100 | 100 | 100 |
| `/support.html` | 100 | 100 | 100 | 100 |
| `/terms.html` | 100 | 100 | 100 | 100 |
| `/contributions.html` | 100 | 100 | 100 | 100 |
| `/get/` | 100 | 100 | 100 | 100 |
| `/404.html` | 100 | 100 | 100 | 63 |

The styled 404 page is intentionally set to `noindex`. Lighthouse applies that SEO penalty when measuring the page directly. Homepage transfer size was 148 KiB. No page made external requests during the automated load check.

## Browser checks

- Confirmed all existing public routes, the exact Google verification response, and the styled 404 document.
- Checked 36 internal URLs and fragment targets.
- Confirmed no horizontal overflow at 360, 375, 768, 1024, or 1440 px.
- Axe reported zero automated WCAG A/AA violations on the eight styled pages at 375 and 1440 px. Cyan contrast is 7.70:1 on the page navy and 6.99:1 on card navy.
- Verified the keyboard skip link, required contact fields, and the generated email draft with encoded values.
- Compared the visible main content on the six supporting pages against the previous `main` revision. The text matched. The download script also matched byte-for-byte. Both iOS and Android redirects resolved when supplied with temporary test URLs.
- The CNAME, Pages marker, Google verification file, and approved Gladhand wordmark matched the previous `main` revision.

## External links

All five existing outbound destinations were preserved. The execution environment proxy returned HTTP 403 on its CONNECT tunnels, so their live responses could not be verified.
