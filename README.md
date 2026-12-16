# Cross-Site Scripting (XSS) — DOM Rendering Lab

## Interactive technical simulation — start here

**[Download/open the browser simulation source](docs/simulation.html)** · [Unified five-mission workbench](https://github.com/DynamicConstructor/DynamicConstructor/blob/main/docs/index.html)

For a no-install local demo, download the HTML file (use GitHub's download/raw-file control), then open the saved file in a modern browser. Alternatively, clone this repository and open `docs/simulation.html`. GitHub's source viewer does not execute the HTML. No server, external packages, or paid CI is needed.

Select a mission, fixture tier and mode, then start. Inspect fictional evidence, answer three technical objectives, submit for automatic scoring and export a JSON report. Training/demo mode includes explanations; assessment mode withholds them until submission. Each mission also links to a separate real coding extension in its source repository. Higher tiers vary evidence parameters in this initial release; original advanced coding scenarios are still to be added.

The simulation is safe for static hosting: no real targets, live SQL execution, untrusted HTML rendering or external network requests. Intentionally vulnerable original exercises remain local-only. Browser scores are self-reported, not identity-verified or evidence of independent authorship. No personal completion is claimed.


### Employer-review enhancement: defensive link handling

`link_hardening.mjs` demonstrates literal-text rendering and explicit HTTPS destination validation. It complements the existing intentionally unsafe local XSS demonstrations; it is not a complete sanitizer.

```bash
node --test tests/test_link_hardening.mjs
node --test tests/test_logic.mjs
python -m unittest discover -s tests -v
```

**Walkthrough and evidence checklist:** [Employer demonstration](docs/EMPLOYER-DEMO.md). This is an educational demonstration, not a production deployment; manually reproduce the outcomes before claiming independent implementation.

**Start here:** [Technical case study](docs/CASE-STUDY.md) · [Cloud verification](docs/VALIDATION.md) · [Browser demonstration instructions](docs/DEMO-EVIDENCE.md)

**Type:** Local-only, deliberately vulnerable educational page. Never deploy this page publicly.

## Objective
Contrast `innerHTML` (unsafe for untrusted input) with `textContent` (safe text rendering). This demo uses a harmless HTML-markup injection to reveal the difference without stealing data or contacting external servers.

## Run

Open `index.html` locally in a modern browser. The preset input is `<strong>INJECTED MARKUP</strong>`.

1. Click **Unsafe render**: the text becomes bold HTML markup.
2. Click **Safe render**: the angle brackets display literally as text.
3. Try a few harmless strings; observe how DOM parsing differs.

Automated source-level checks (Python 3.10+):

```bash
python -m unittest discover -s tests -v
```

For browser-level verification, open `browser-checks.html` in the same folder. It uses ordinary DOM APIs with no external dependencies and displays PASS/FAIL for three behavioral checks.

## Expanded interactive workbench

Serve `advanced.html` **only on local loopback** for three rendering contexts: direct input, fragment text from the local URL, and a locally stored note. Each context compares deliberately unsafe HTML parsing with literal text rendering. All examples use harmless formatting markup; there is no outbound network call. Browser module imports can be blocked on `file://` pages, so use the local command below. This workbench is **not safe to deploy to a website**.

```bash
python -m http.server 8766 --bind 127.0.0.1
# In a browser, visit http://127.0.0.1:8766/advanced.html; stop the server with Ctrl+C.
node --test tests/test_logic.mjs
python -m unittest discover -s tests -v
```

The eight Node tests cover text length limits, fragment decoding, mode labeling, non-string values, and excessively long fragment inputs. Two existing Python checks verify source composition (ten automated checks total). Complete browser-level checks and save screenshots before making a personal assessment claim.

## Finding

**Cause:** `innerHTML` parses untrusted strings as markup, which can become XSS when executable HTML/event attributes are allowed into the DOM. **Remediation:** Use `textContent` for plain text and context-appropriate sanitization for intentionally supported HTML. Content Security Policy adds defense in depth but does not replace safe output handling.

**Evidence:** The project includes both implementations and static regression checks. A real browser screenshot and personal execution notes must be added by Alexander before describing this as a hands-on browser assessment.

## Security finding — XSS-001

| Field | Assessment |
|---|---|
| Asset | Local `index.html` demonstration |
| Weakness | User input assigned to `innerHTML` |
| Observation | Harmless `<strong>` markup is parsed in unsafe mode |
| Risk | Untrusted active markup may run in vulnerable contexts |
| Mitigation | `textContent` for literal output; vetted sanitization when HTML is required |
| Verification | Browser checks assert unsafe HTML parsing versus safe literal text |

This is an intentionally vulnerable **local example**, not an assessment of an external website.

## Evidence checklist

- [ ] Screenshot unsafe rendering
- [ ] Screenshot safe rendering
- [ ] Run source-level checks
- [ ] Explain why safe text rendering works
- [ ] Add an original test or accessibility improvement
