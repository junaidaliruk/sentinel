import * as z from "zod";

export const investigationInput = z
  .object({
    kind: z.enum(["email", "link"]),
    content: z
      .string()
      .trim()
      .min(3, "Add an email or link to investigate.")
      .max(12000, "Please keep your submission under 12,000 characters."),
    consent: z.literal(true, { error: "Please agree to AI analysis before continuing." }),
  })
  .superRefine((data, ctx) => {
    if (data.kind !== "link") return;
    try {
      const url = new URL(data.content);
      if (!["http:", "https:"].includes(url.protocol) || !url.hostname.includes("."))
        throw new Error("Invalid URL");
    } catch {
      ctx.addIssue({
        code: "custom",
        path: ["content"],
        message: "Enter a complete http:// or https:// link.",
      });
    }
  });

export const investigationReport = z.object({
  verdict: z.enum(["phishing", "suspicious", "no_obvious_signs", "insufficient_evidence"]),
  summary: z.string(),
  evidence: z
    .array(z.object({ title: z.string(), observation: z.string(), explanation: z.string() }))
    .max(6),
  nextSteps: z.array(z.string()).max(4),
});
export type InvestigationReport = z.infer<typeof investigationReport>;

export const reportLabels: Record<InvestigationReport["verdict"], string> = {
  phishing: "Likely phishing",
  suspicious: "Suspicious",
  no_obvious_signs: "No obvious phishing signs",
  insufficient_evidence: "Not enough evidence",
};

export const sampleEmail =
  "From: PayPal Security <security@paypal-account.example>\nSubject: Your account has been limited\n\nYour PayPal account will be suspended in 24 hours. Verify your identity immediately at https://paypal-verify.example/login to restore access.";
