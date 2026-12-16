// Defensive DOM assignment: never concatenate untrusted strings into HTML.
export function safeExternalUrl(value, allowedHosts = ["example.com"]) {
  if (typeof value !== "string" || value.length > 2048) throw new TypeError("Expected a URL string of at most 2048 characters");
  if (!Array.isArray(allowedHosts) || !allowedHosts.length) throw new TypeError("Expected an allowlist of hostnames");
  let parsed;
  try { parsed = new URL(value); } catch { throw new RangeError("Invalid absolute URL"); }
  if (parsed.protocol !== "https:" || parsed.username || parsed.password ||
      !allowedHosts.includes(parsed.hostname.toLowerCase())) {
    throw new RangeError("URL rejected: only allowlisted HTTPS sites without credentials");
  }
  return parsed.href;
}

export function renderSafeLink(anchor, label, destination, allowedHosts = ["example.com"]) {
  if (!anchor || typeof anchor !== "object" || !("textContent" in anchor)) {
    throw new TypeError("Expected a DOM anchor-like element");
  }
  if (typeof label !== "string" || label.length > 500) throw new TypeError("Invalid link text");
  const href = safeExternalUrl(destination, allowedHosts);
  anchor.textContent = label;
  anchor.href = href;
  anchor.rel = "noopener noreferrer";
  return href;
}
