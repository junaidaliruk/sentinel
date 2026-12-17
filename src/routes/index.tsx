import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  Heart,
  Link2,
  Mail,
  ShieldCheck,
  Sparkles,
  TriangleAlert,
} from "lucide-react";
import { Investigator } from "@/components/investigator";
import { Mascot, Reveal } from "@/components/mascot";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { investigate?: boolean } =>
    search["investigate"] === true ? { investigate: true } : {},
  head: () => ({
    meta: [
      { title: "Sentinel — Don’t guess. Investigate." },
      {
        name: "description",
        content:
          "Investigate suspicious emails and links with Sentinel, a free, open-source phishing analysis tool. Clear evidence. Plain-English answers.",
      },
      { property: "og:title", content: "Sentinel — Don’t guess. Investigate." },
      {
        property: "og:description",
        content: "The open-source phishing investigator. Clear evidence, not just a warning.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { investigate: open } = Route.useSearch();
  const navigate = Route.useNavigate();
  const openInvestigator = () => navigate({ search: { investigate: true }, resetScroll: false });
  return (
    <main className="home">
      <section className="hero">
        <div className="hero-scene" aria-hidden="true">
          <div className="hero-blob" />
          <Mascot className="hero-mascot" />
          <span className="chip chip-mail">
            <Mail size={18} strokeWidth={2.8} /> “Verify now!”
          </span>
          <span className="chip chip-link">
            <Link2 size={18} strokeWidth={2.8} /> paypa<b>1</b>.example
          </span>
          <span className="chip chip-flag">
            <TriangleAlert size={18} strokeWidth={2.8} /> Red flag
          </span>
          <span className="chip chip-ok">
            <Check size={18} strokeWidth={4} />
          </span>
          <Sparkles className="spark spark-1" size={26} />
          <Sparkles className="spark spark-2" size={18} />
        </div>
        <div className="hero-copy">
          <span className="eyebrow-text">Free · Open source · No account</span>
          <h1>The free, friendly way to spot phishing.</h1>
          <p>
            Paste a suspicious email or link. Sentinel shows you the red flags in plain English, so
            you know what to do next.
          </p>
          <div className="hero-actions">
            <button className="btn btn-lg" onClick={openInvestigator}>
              Investigate an email or link
            </button>
            <Link className="btn btn-ghost btn-lg" to="/" hash="how-it-works">
              See how it works
            </Link>
          </div>
        </div>
      </section>

      <div className="trust-strip">
        <div>
          <span>
            <Mail size={20} strokeWidth={2.6} /> Emails
          </span>
          <span>
            <Link2 size={20} strokeWidth={2.6} /> Links
          </span>
          <span>
            <ShieldCheck size={20} strokeWidth={2.6} /> Clear evidence
          </span>
          <span>
            <Heart size={20} strokeWidth={2.6} /> Free for everyone
          </span>
        </div>
      </div>

      <section className="features" id="about">
        <Reveal className="feature">
          <div className="feature-copy">
            <h2 className="tone-green">spot the tricks.</h2>
            <p>
              Sentinel reads an email the way a careful friend would. It points out look-alike
              senders, pushy deadlines, and unusual requests hiding in the message.
            </p>
            <button className="btn" onClick={openInvestigator}>
              Investigate email <ArrowRight size={18} strokeWidth={3} />
            </button>
          </div>
          <div className="art art-green" aria-hidden="true">
            <div className="mail-card">
              <span className="example-tag">Example</span>
              <div className="mail-from">
                <span className="avatar">P</span>
                <div>
                  <b>PayPal Security</b>
                  <small>
                    security@<mark>paypal-account.example</mark>
                  </small>
                </div>
              </div>
              <strong>Your account has been limited</strong>
              <p>
                Your account will be <mark>suspended in 24 hours</mark>. Verify your identity
                immediately.
              </p>
              <span className="mail-button">Verify now</span>
            </div>
            <span className="flag flag-a">
              <TriangleAlert size={15} strokeWidth={3} /> Look-alike sender
            </span>
            <span className="flag flag-b">
              <TriangleAlert size={15} strokeWidth={3} /> Pushy deadline
            </span>
          </div>
        </Reveal>
        <Reveal className="feature feature-flip">
          <div className="feature-copy">
            <h2 className="tone-blue">look before you click.</h2>
            <p>
              Check a link without ever opening it. Sentinel examines the address itself for swapped
              letters, strange endings, and other suspicious structure.
            </p>
            <button className="btn btn-blue" onClick={openInvestigator}>
              Investigate link <ArrowRight size={18} strokeWidth={3} />
            </button>
          </div>
          <div className="art art-blue" aria-hidden="true">
            <div className="url-card">
              <span className="example-tag">Example</span>
              <div className="url-line">
                <Link2 size={20} strokeWidth={2.8} />
                <span>
                  https://paypa<b>1</b>-login.example
                </span>
              </div>
              <div className="url-notes">
                <span className="note note-red">“1” instead of “l”</span>
                <span className="note note-blue">Never opened, only read</span>
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal className="feature">
          <div className="feature-copy">
            <h2 className="tone-yellow">evidence you understand.</h2>
            <p>
              No scary jargon and no mystery scores. You get a verdict, the reasons behind it, and
              the safest next steps. No sign-up needed.
            </p>
            <Link className="btn btn-ghost" to="/docs" hash="understanding">
              Understand a verdict
            </Link>
          </div>
          <div className="art art-yellow" aria-hidden="true">
            <div className="verdict-card">
              <div className="verdict-top">
                <TriangleAlert size={22} strokeWidth={2.8} /> Suspicious
              </div>
              <ul>
                <li>
                  <span>
                    <Check size={13} strokeWidth={4} />
                  </span>{" "}
                  Sender doesn’t match the brand
                </li>
                <li>
                  <span>
                    <Check size={13} strokeWidth={4} />
                  </span>{" "}
                  Asks you to act right now
                </li>
                <li>
                  <span>
                    <Check size={13} strokeWidth={4} />
                  </span>{" "}
                  Link goes somewhere unexpected
                </li>
              </ul>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="how" id="how-it-works">
        <Reveal>
          <h2>How it works</h2>
          <p className="section-lead">Three small steps. No account needed.</p>
        </Reveal>
        <div className="steps">
          <Reveal className="step step-green">
            <span className="step-num">1</span>
            <h3>Paste an email or link</h3>
            <p>Remove sensitive information before submitting.</p>
          </Reveal>
          <Reveal className="step step-blue" delay={110}>
            <span className="step-num">2</span>
            <h3>Investigate the evidence</h3>
            <p>AI looks for visible phishing indicators.</p>
          </Reveal>
          <Reveal className="step step-yellow" delay={220}>
            <span className="step-num">3</span>
            <h3>Understand the result</h3>
            <p>Read the reasons and practical next steps.</p>
          </Reveal>
        </div>
        <p className="plain-disclaimer">
          <ShieldCheck size={18} strokeWidth={2.6} /> No links are opened. AI assessments are
          guidance, not guarantees of safety.
        </p>
      </section>

      <section className="cta-band">
        <Reveal className="cta-inner">
          <Mascot className="cta-mascot" />
          <div>
            <h2>Don’t guess. Investigate.</h2>
            <p>
              Free, open source, and ready when something in your inbox feels off.{" "}
              <Link to="/docs">Read the docs.</Link>
            </p>
          </div>
          <button className="btn btn-white btn-lg" onClick={openInvestigator}>
            Investigate an email or link
          </button>
        </Reveal>
      </section>
      <Investigator
        open={!!open}
        onOpenChange={(isOpen) =>
          navigate({ search: isOpen ? { investigate: true } : {}, resetScroll: false })
        }
      />
    </main>
  );
}
