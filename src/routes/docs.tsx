import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, TriangleAlert } from "lucide-react";

export const Route = createFileRoute("/docs")({
  head: () => ({
    meta: [
      { title: "Documentation — Sentinel" },
      {
        name: "description",
        content:
          "How to investigate suspicious emails and links with Sentinel, understand the evidence, and use AI-assisted assessments responsibly.",
      },
      { property: "og:title", content: "Documentation — Sentinel" },
      {
        property: "og:description",
        content: "A practical guide to Sentinel’s investigations and their limitations.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Documentation,
});

function Documentation() {
  return (
    <main className="docs-page">
      <span className="docs-kicker">
        <BookOpen size={16} strokeWidth={2.8} /> Documentation
      </span>
      <h1>
        A clearer picture.
        <br />A safer next step.
      </h1>
      <p className="docs-intro">
        Sentinel is your second opinion on suspicious emails and links. Here’s how to use it, and
        what its answers mean.
      </p>
      <div className="docs-layout">
        <aside>
          <a href="#getting-started">Getting started</a>
          <a href="#understanding">Understanding a verdict</a>
          <a href="#limitations">What Sentinel can’t verify</a>
          <a href="#privacy">Your submission</a>
        </aside>
        <div className="docs-content">
          <section id="getting-started">
            <h2>Getting started</h2>
            <ol>
              <li>Choose “Investigate” and select Email or Link.</li>
              <li>
                For an email, paste the sender, subject, message, and visible URLs. For a link,
                paste the complete http:// or https:// address.
              </li>
              <li>
                Remove passwords, payment details, and other sensitive personal information. Agree
                to AI analysis, then choose Investigate.
              </li>
              <li>Read the assessment, supporting evidence, and recommended next steps.</li>
            </ol>
            <Link to="/" search={{ investigate: true }} className="btn">
              Start an investigation <ArrowRight size={18} strokeWidth={3} />
            </Link>
          </section>
          <section id="understanding">
            <h2>Understanding a verdict</h2>
            <dl>
              <dt>Likely phishing</dt>
              <dd>
                The submitted content shows strong phishing indicators. Don’t follow its links;
                verify independently.
              </dd>
              <dt>Suspicious</dt>
              <dd>
                Some red flags are present, but the provided information doesn’t support a stronger
                conclusion.
              </dd>
              <dt>No obvious phishing signs</dt>
              <dd>
                No obvious indicators were found in what you pasted. This is not a guarantee that
                the message or link is safe.
              </dd>
              <dt>Not enough evidence</dt>
              <dd>
                The information is too limited to assess. An ordinary-looking URL alone is often
                insufficient.
              </dd>
            </dl>
          </section>
          <section id="limitations">
            <h2>What Sentinel can’t verify</h2>
            <div className="docs-warning">
              <TriangleAlert size={22} strokeWidth={2.6} />
              <p>
                Sentinel analyzes submitted text. It does not open links, inspect live websites,
                scan attachments, or check threat-reputation databases.
              </p>
            </div>
            <p>
              It does not perform DNS, WHOIS, certificate, redirect, or SPF/DKIM/DMARC checks. AI
              can make mistakes and may miss a sophisticated attack. Treat the result as guidance,
              not proof.
            </p>
            <p>
              If something seems wrong, open the organization’s official app or type its known
              website address yourself. Contact the organization through an independently verified
              channel. Never reply with passwords or one-time codes.
            </p>
          </section>
          <section id="privacy">
            <h2>Your submission</h2>
            <p>
              The content you submit is sent to the AI analysis service when you explicitly agree
              and press Investigate. Remove confidential information first.
            </p>
            <p>
              This version does not save investigation reports or submissions in a Sentinel history.
              Your input stays on the current screen so you can review it or try again. Closing the
              browser or reloading the page clears it.
            </p>
            <p>
              Example reports use fictional reserved domains and are clearly labeled. They are not
              live threat-intelligence results.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
