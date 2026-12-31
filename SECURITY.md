# Security Policy

## Supported Versions

Only the latest commit on `main` receives security updates.

## Reporting a Vulnerability

Please report security issues privately through **GitHub Security Advisories** under the repository's **Security** tab instead of opening a public issue.

## Client-Side App Security Notes

- All calculations run locally in the browser; no tenant or rent data is transmitted to a backend server.
- Custom charge suggestions are stored locally in `localStorage` (`rent_calc_custom_charge_names_v1`).
- Never introduce `innerHTML` with unsanitized user input; continue using `textContent` and `createElement`.
- Note that `html2canvas` (`1.4.1`) loads from `cdnjs.cloudflare.com`; consider adding a Subresource Integrity (`integrity`) hash or self-hosting the script for stricter supply-chain security.
