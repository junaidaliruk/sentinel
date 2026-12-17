import { describe, expect, it } from "vitest";
import { investigationInput, investigationReport, sampleEmail } from "@/lib/investigation";

describe("Investigation boundaries", () => {
  it("accepts a real email submission with consent", () => {
    expect(
      investigationInput.safeParse({ kind: "email", content: sampleEmail, consent: true }).success,
    ).toBe(true);
  });
  it("requires explicit consent before sending content", () => {
    expect(
      investigationInput.safeParse({ kind: "email", content: sampleEmail, consent: false }).success,
    ).toBe(false);
  });
  it("accepts complete HTTP or HTTPS links but rejects executable and malformed links", () => {
    for (const content of ["https://example.com/account", "http://example.com"])
      expect(investigationInput.safeParse({ kind: "link", content, consent: true }).success).toBe(
        true,
      );
    for (const content of ["javascript:alert(1)", "file:///etc/passwd", "not a link", "https://"])
      expect(investigationInput.safeParse({ kind: "link", content, consent: true }).success).toBe(
        false,
      );
  });
  it("rejects empty and oversized submissions", () => {
    for (const content of ["   ", "a".repeat(12001)])
      expect(investigationInput.safeParse({ kind: "email", content, consent: true }).success).toBe(
        false,
      );
  });
  it("does not accept an AI verdict that guarantees safety", () => {
    expect(
      investigationReport.safeParse({
        verdict: "safe",
        summary: "Safe",
        evidence: [],
        nextSteps: [],
      }).success,
    ).toBe(false);
  });
});
