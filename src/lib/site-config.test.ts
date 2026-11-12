import { describe, it, expect } from "vitest";
import { kiwifyUrl } from "./site-config";
describe("checkout link", () => {
  it("accepts https Kiwify links", () => expect(kiwifyUrl("https://pay.kiwify.com.br/abc")).toBe("https://pay.kiwify.com.br/abc"));
  it("rejects other hosts", () => expect(kiwifyUrl("https://evil.com/kiwify.com")).toBeNull());
  it("rejects http", () => expect(kiwifyUrl("http://pay.kiwify.com/abc")).toBeNull());
});
