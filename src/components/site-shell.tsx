import { Link } from "@tanstack/react-router";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowRight, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Mascot, SentinelMark } from "./mascot";

export function SentinelLogo() {
  return (
    <span className="sentinel-logo">
      <SentinelMark />
      <span>sentinel</span>
    </span>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  const [repoOpen, setRepoOpen] = useState(false);
  return (
    <>
      <header className="site-nav">
        <div className="nav-inner">
          <Link to="/" aria-label="Sentinel home">
            <SentinelLogo />
          </Link>
          <nav aria-label="Main navigation">
            <Link to="/" hash="about">
              About
            </Link>
            <Link to="/" hash="how-it-works">
              How it works
            </Link>
            <Link to="/docs">Docs</Link>
            <button onClick={() => setRepoOpen(true)}>Source</button>
          </nav>
          <Link to="/" search={{ investigate: true }} className="btn btn-blue btn-sm">
            Investigate
          </Link>
        </div>
      </header>
      {children}
      <footer className="site-footer">
        <div className="footer-inner">
          <SentinelLogo />
          <span className="footer-tag">The free, open-source phishing investigator.</span>
          <nav aria-label="Footer">
            <Link to="/docs">Documentation</Link>
            <Link to="/" search={{ investigate: true }}>
              Investigate
            </Link>
            <button onClick={() => setRepoOpen(true)}>GitHub</button>
          </nav>
        </div>
      </footer>
      <Dialog.Root open={repoOpen} onOpenChange={setRepoOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="dialog-overlay" />
          <Dialog.Content className="dialog-content compact-dialog">
            <Mascot className="dialog-mascot" />
            <Dialog.Title className="dialog-title">Open by design.</Dialog.Title>
            <Dialog.Description className="dialog-description">
              Sentinel is a free, open-source project. The project’s repository link hasn’t been
              connected to this website yet.
            </Dialog.Description>
            <p className="muted-note">
              You can still investigate an email or link, or read the documentation.
            </p>
            <Link to="/docs" className="btn btn-block" onClick={() => setRepoOpen(false)}>
              Read the docs <ArrowRight size={18} strokeWidth={3} />
            </Link>
            <Dialog.Close className="dialog-close" aria-label="Close repository information">
              <X size={20} strokeWidth={3} />
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
