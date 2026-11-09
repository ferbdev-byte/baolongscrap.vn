import { test } from "node:test";
import assert from "node:assert/strict";
import { toMessage, validateRequest } from "./validate.ts";

const ok = { material: "Đồng", weight: "", address: "Rạch Giá", note: "", name: "An", phone: "087.678.9252" };

test("accepts a complete request", () => assert.deepEqual(validateRequest(ok), {}));

test("flags each missing required field", () => {
  const e = validateRequest({ material: "", weight: "", address: " ", note: "", name: "", phone: "" });
  assert.deepEqual(Object.keys(e).sort(), ["address", "material", "name", "phone"]);
});

test("rejects a bad phone", () => assert.ok(validateRequest({ ...ok, phone: "abc" }).phone));

test("message skips empty optional lines", () => {
  assert.equal(toMessage(ok), "Loại: Đồng\nĐịa chỉ thu gom: Rạch Giá\n(Gửi từ Zalo Mini App)");
  assert.match(toMessage({ ...ok, weight: "Trên 1 tấn", note: "Gọi trước" }), /Khối lượng: Trên 1 tấn\n.*\nGhi chú: Gọi trước/);
});
