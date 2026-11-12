import { describe, expect, it } from "vitest";
import { withCampaignParams } from "./checkout-campaign";

describe("Kiwify checkout campaign forwarding", () => {
  const checkout = "https://pay.kiwify.com.br/ABC123";
  it("forwards only known UTM parameters", () => {
    const result = new URL(withCampaignParams(checkout, "?utm_source=meta&utm_campaign=christmas&email=private%40example.com&token=secret"));
    expect(result.searchParams.get("utm_source")).toBe("meta");
    expect(result.searchParams.get("utm_campaign")).toBe("christmas");
    expect(result.searchParams.has("email")).toBe(false);
    expect(result.searchParams.has("token")).toBe(false);
  });
  it("preserves checkout tracking fields already set", () => {
    const result = new URL(withCampaignParams(checkout + "?utm_source=official&src=original", "?utm_source=meta&utm_medium=paid"));
    expect(result.searchParams.get("utm_source")).toBe("official");
    expect(result.searchParams.get("utm_medium")).toBe("paid");
    expect(result.searchParams.get("src")).toBe("original");
  });
  it("does not forward excessively long values", () => {
    const result = new URL(withCampaignParams(checkout, "?utm_campaign=" + "x".repeat(201)));
    expect(result.searchParams.has("utm_campaign")).toBe(false);
  });
  it("does not change the path or host", () => {
    const result = new URL(withCampaignParams(checkout, "?utm_content=ad_1"));
    expect(result.origin).toBe("https://pay.kiwify.com.br");
    expect(result.pathname).toBe("/ABC123");
  });
});
