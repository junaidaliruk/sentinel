import { createServerFn } from "@tanstack/react-start";
import { investigationInput } from "./investigation";

export const investigate = createServerFn({ method: "POST" })
  .inputValidator((input) => investigationInput.parse(input))
  .handler(async ({ data }) => {
    const { analyzeSubmission } = await import("./investigation.server");
    return analyzeSubmission(data);
  });
