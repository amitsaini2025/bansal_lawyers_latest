import assert from "node:assert/strict";
import test from "node:test";
import {
  canViewHealthDetails,
  healthClientIp,
  ipIsAllowed,
  normalizeIp,
  parseAllowedIps,
  PUBLIC_HEALTH,
} from "../lib/health.ts";

test("public health payload only exposes status", () => {
  assert.deepEqual(PUBLIC_HEALTH, { status: "ok" });
  assert.deepEqual(Object.keys(PUBLIC_HEALTH), ["status"]);
});

test("allowlist parsing ignores blanks and IPv4-mapped addresses", () => {
  assert.deepEqual(parseAllowedIps(" 203.0.113.10, ,::ffff:127.0.0.1 "), ["203.0.113.10", "127.0.0.1"]);
  assert.equal(normalizeIp("::ffff:192.0.2.8"), "192.0.2.8");
});

test("full health details stay hidden unless the client IP is allowlisted", () => {
  const headers = new Headers({ "cf-connecting-ip": "198.51.100.20" });
  assert.equal(healthClientIp(headers), "198.51.100.20");
  assert.equal(canViewHealthDetails(headers, []), false);
  assert.equal(canViewHealthDetails(headers, ["203.0.113.10"]), false);
  assert.equal(canViewHealthDetails(headers, ["198.51.100.20"]), true);
  assert.equal(ipIsAllowed("::ffff:198.51.100.20", ["198.51.100.20"]), true);
});
