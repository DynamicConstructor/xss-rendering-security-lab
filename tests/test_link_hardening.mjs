import test from "node:test";
import assert from "node:assert/strict";
import {safeExternalUrl, renderSafeLink} from "../link_hardening.mjs";

test("allows explicit HTTPS host", () => {
  assert.equal(safeExternalUrl("https://example.com/safe?x=1"), "https://example.com/safe?x=1");
});
test("rejects JavaScript, data URLs, and HTTP downgrade", () => {
  for (const value of ["javascript:alert(1)", "data:text/html,x", "http://example.com/"]) {
    assert.throws(() => safeExternalUrl(value), RangeError);
  }
});
test("rejects lookalike and credential URLs", () => {
  for (const value of ["https://example.com.evil.test", "https://user@example.com", "https://evil.test/"]) {
    assert.throws(() => safeExternalUrl(value), RangeError);
  }
});
test("renders text without treating markup as HTML", () => {
  const node = {textContent: "", href: "", rel: ""};
  renderSafeLink(node, "<img src=x onerror=alert(1)>", "https://example.com/docs");
  assert.equal(node.textContent, "<img src=x onerror=alert(1)>");
  assert.equal(node.href, "https://example.com/docs");
  assert.equal(node.rel, "noopener noreferrer");
});
test("refuses to modify node for rejected destination", () => {
  const node = {textContent: "original", href: "safe", rel: ""};
  assert.throws(() => renderSafeLink(node, "new", "javascript:alert(1)"), RangeError);
  assert.equal(node.textContent, "original");
});
test("enforces input validation", () => {
  assert.throws(() => safeExternalUrl({}), TypeError);
  assert.throws(() => renderSafeLink({}, "label", "https://example.com"), TypeError);
  assert.throws(() => renderSafeLink({textContent: ""}, "a".repeat(501), "https://example.com"), TypeError);
});
