import * as Dialog from "@radix-ui/react-dialog";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  ArrowRight,
  Check,
  CircleHelp,
  Link2,
  Mail,
  ShieldCheck,
  Sparkles,
  TriangleAlert,
  X,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { investigate } from "@/lib/investigation.functions";
import {
  investigationInput,
  reportLabels,
  sampleEmail,
  type InvestigationReport,
} from "@/lib/investigation";
import { Mascot } from "./mascot";

function VerdictIcon({ verdict }: { verdict: InvestigationReport["verdict"] }) {
  if (verdict === "no_obvious_signs") return <ShieldCheck size={28} strokeWidth={2.6} />;
  if (verdict === "insufficient_evidence") return <CircleHelp size={28} strokeWidth={2.6} />;
  return <TriangleAlert size={28} strokeWidth={2.6} />;
}

export function Investigator({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [kind, setKind] = useState<"email" | "link">("email");
  const [content, setContent] = useState("");
  const [consent, setConsent] = useState(false);
  const [validation, setValidation] = useState("");
  const call = useServerFn(investigate);
  const analysis = useMutation({ mutationFn: call, retry: false });
  const report = analysis.data?.report;
  function submit(event: FormEvent) {
    event.preventDefault();
    const input = investigationInput.safeParse({ kind, content, consent });
    if (!input.success) {
      setValidation(input.error.issues[0]?.message ?? "Check your submission.");
      return;
    }
    setValidation("");
    analysis.mutate({ data: input.data });
  }
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="dialog-overlay" />
        <Dialog.Content className="dialog-content investigator-dialog">
          <div className="dialog-head">
            <Mascot className="dialog-mascot" />
            <div>
              <Dialog.Title className="dialog-title">Let’s check the evidence.</Dialog.Title>
              <Dialog.Description className="dialog-description">
                Paste a suspicious email or link. Get an AI-assisted assessment with plain-English
                evidence.
              </Dialog.Description>
            </div>
          </div>
          <Dialog.Close className="dialog-close" aria-label="Close investigation">
            <X size={20} strokeWidth={3} />
          </Dialog.Close>
          {!report ? (
            <form onSubmit={submit}>
              <fieldset className="input-kind" disabled={analysis.isPending}>
                <legend className="sr-only">What are you investigating?</legend>
                {(["email", "link"] as const).map((value) => (
                  <label key={value} className={kind === value ? "selected" : ""}>
                    <input
                      type="radio"
                      name="kind"
                      value={value}
                      checked={kind === value}
                      onChange={() => {
                        setKind(value);
                        setContent("");
                        setValidation("");
                        analysis.reset();
                      }}
                    />
                    {value === "email" ? (
                      <Mail size={20} strokeWidth={2.6} />
                    ) : (
                      <Link2 size={20} strokeWidth={2.6} />
                    )}
                    {value === "email" ? "Email" : "Link"}
                  </label>
                ))}
              </fieldset>
              <label className="field-label" htmlFor="submission">
                {kind === "email" ? "Suspicious email" : "Suspicious link"}
              </label>
              <textarea
                id="submission"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                maxLength={12000}
                disabled={analysis.isPending}
                placeholder={
                  kind === "email"
                    ? "Paste the email, including the sender, subject, and any links…"
                    : "https://example.com/suspicious-link"
                }
                rows={kind === "email" ? 6 : 3}
              />
              <div className="field-meta">
                <button
                  type="button"
                  disabled={analysis.isPending}
                  onClick={() => {
                    setKind("email");
                    setContent(sampleEmail);
                    analysis.reset();
                    setValidation("");
                  }}
                >
                  <Sparkles size={14} strokeWidth={2.6} /> Use an example email
                </button>
                <span>{content.length.toLocaleString()} / 12,000</span>
              </div>
              <label className="consent-label">
                <input
                  type="checkbox"
                  checked={consent}
                  disabled={analysis.isPending}
                  onChange={(e) => setConsent(e.target.checked)}
                />
                <span>
                  I agree to send this content to the AI analysis service. I’ve removed passwords
                  and sensitive personal information.
                </span>
              </label>
              <p className="analysis-limits">
                <ShieldCheck size={18} strokeWidth={2.6} /> We analyze what you paste. We don’t
                visit the link or verify the sender. Results are guidance, not a guarantee of
                safety.
              </p>
              {(validation || analysis.data?.error || analysis.isError) && (
                <p className="form-error" role="alert">
                  {validation ||
                    analysis.data?.error ||
                    "The investigation couldn’t connect. Your input is still here; please try again later."}
                </p>
              )}
              <button
                className="btn btn-block analyze-button"
                type="submit"
                disabled={analysis.isPending}
              >
                {analysis.isPending ? (
                  <>Investigating the evidence…</>
                ) : (
                  <>
                    Investigate {kind} <ArrowRight size={18} strokeWidth={3} />
                  </>
                )}
              </button>
              {analysis.isPending && (
                <div className="scan-panel" role="status">
                  <div className="scan-bar">
                    <i />
                  </div>
                  <p>Looking at the wording, sender, and visible links. This can take a moment.</p>
                </div>
              )}
            </form>
          ) : (
            <div className="live-report" aria-live="polite">
              <div className={`report-verdict verdict-${report.verdict}`}>
                <VerdictIcon verdict={report.verdict} />
                <h3>{reportLabels[report.verdict]}</h3>
              </div>
              <p className="report-summary">{report.summary}</p>
              <h4>The evidence</h4>
              {report.evidence.length === 0 && (
                <p className="muted-note">
                  There isn’t enough visible evidence to draw a stronger conclusion.
                </p>
              )}
              {report.evidence.map((item, i) => (
                <div
                  className="live-evidence"
                  key={i}
                  style={{ animationDelay: `${120 + i * 90}ms` }}
                >
                  <span className="evidence-number">{i + 1}</span>
                  <div>
                    <h5>{item.title}</h5>
                    <blockquote>{item.observation}</blockquote>
                    <p>{item.explanation}</p>
                  </div>
                </div>
              ))}
              <h4>What to do next</h4>
              <ul className="next-steps">
                {report.nextSteps.map((step, i) => (
                  <li key={i}>
                    <span className="step-check">
                      <Check size={14} strokeWidth={4} />
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
              <p className="analysis-limits">
                <ShieldCheck size={18} strokeWidth={2.6} /> AI-assisted, based only on your
                submission. No live website, reputation, or email-authentication checks were
                performed.
              </p>
              <button
                className="btn btn-block analyze-button"
                onClick={() => {
                  analysis.reset();
                  setContent("");
                  setConsent(false);
                }}
              >
                Start a new investigation <ArrowRight size={18} strokeWidth={3} />
              </button>
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
