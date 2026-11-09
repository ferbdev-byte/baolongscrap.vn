import { test } from "node:test";
import assert from "node:assert/strict";
import { validateContact } from "./validate.ts";

const ok = { name: "An", email: "an@example.com", phone: "087.678.9252", service: "", message: "Báo giá" };

test("accepts a complete form", () => assert.equal(validateContact(ok), null));
test("requires name, email, message", () => {
  for (const k of ["name", "email", "message"]) assert.ok(validateContact({ ...ok, [k]: " " }));
});
test("rejects bad email", () => assert.equal(validateContact({ ...ok, email: "an@" }), "Email không hợp lệ"));
test("phone is optional but checked", () => {
  assert.equal(validateContact({ ...ok, phone: "" }), null);
  assert.ok(validateContact({ ...ok, phone: "abc" }));
});
