# Employer demo: safe dynamic external links

Run `node --test tests/test_link_hardening.mjs` and the existing XSS lab tests.

**Problem:** In a rendering interface, untrusted link labels and destinations are distinct attack surfaces. Rendering labels as HTML or accepting dangerous URL schemes could create security vulnerabilities.

**Method:** Assign label through `textContent`, reject untrusted `javascript:`, `data:`, plaintext HTTP, credential-bearing URLs and unapproved hostnames, then assign only a validated HTTPS URL to `href`. Add tab-isolation `rel` attributes.

**Limits:** This is a reusable defensive helper, not a sanitizer, nor a general complete XSS prevention guarantee. Host policies and redirects need app-specific review. It does not itself constitute browser-end-to-end verification.

**Interview walkthrough:** Explain DOM sinks, encoding versus sanitization, why URL validation requires parsing, and limitations of a hostname allowlist.

**Owner evidence:** Reproduce tests, show a benign label containing apparent HTML remains literal text, and explain at least one rejected URL. Identify AI-assisted contributions honestly.
