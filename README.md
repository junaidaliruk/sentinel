# Sentinel

A free, friendly phishing investigator. Paste a suspicious email or link and Sentinel explains the red flags in plain English, then tells you what to do next.

- Live site: https://sentinel-phishing.vercel.app/
- Repository: https://github.com/junaidaliruk/sentinel-lovable

## What it does

- Investigates emails and links, with a clear verdict, evidence, and practical next steps.
- Uses SubQ Savant (`subq-savant-1.4`) with structured JSON output for the analysis.
- Never opens submitted links and never visits untrusted content.
- Requires no account and stores no submissions.
- Handles loading, empty, failure, and long-input states, with keyboard access and reduced-motion support.

AI assessments are guidance, not a guarantee of safety.

## Stack

TanStack Start and TanStack Router, React 19, TypeScript, Tailwind CSS 4, Vite, Vitest, and the SubQ Chat Completions API.

## Run locally

```bash
bun install
bun run dev
```

Open the local URL printed by Vite.

## Environment

Live analysis needs a SubQ API key on the server:

```bash
SUBQ_API_KEY=your_key_here
```

Keep it out of source control. The deployed site stores it as a Vercel environment variable.

## Scripts

```bash
bun run dev       # development server
bun run build     # production build
bun run preview   # preview the build
bun run lint      # eslint
bun run test      # vitest (6 tests)
bun run format    # prettier
```

## Tests

The suite covers input validation boundaries, report schema constraints, and route matching:

```bash
bun run test
```

## Deploy

The project is deployed on Vercel from `main`. Add `SUBQ_API_KEY` in the Vercel project's environment variables, then redeploy.
