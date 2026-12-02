import test from "node:test";
import assert from "node:assert/strict";
import { decodeEditorBody, encodeEditorBody } from "../lib/blog/editor-body.ts";
import { cleanEditorHtml } from "../lib/blog/html.ts";

const article =
  '<h2>Civil disputes</h2><p>Send a letter — then <a href="/contact">contact</a> the firm. Amount: $1,000.</p>';

test("encoded save body has no html tags and decodes back", () => {
  const encoded = encodeEditorBody(article);
  assert.equal(encoded.startsWith("b64."), true);
  assert.equal(encoded.includes("<"), false);
  assert.equal(encoded.includes("href"), false);
  assert.equal(decodeEditorBody(encoded), article);
});

test("unicode and a long post round-trip", () => {
  const html = `<p>${"Section 501 — café ".repeat(400)}</p>`;
  assert.equal(decodeEditorBody(encodeEditorBody(html)), html);
});

test("plain html still passes through for an older editor", () => {
  assert.equal(decodeEditorBody(article), article);
  assert.equal(cleanEditorHtml(decodeEditorBody(article)), cleanEditorHtml(article));
});

test("a broken payload is rejected instead of saved", () => {
  assert.throws(() => decodeEditorBody("b64.%%%"));
});
