import { createFileRoute } from "@tanstack/react-router";
import { Download, ExternalLink } from "lucide-react";
import { SiteFrame } from "@/components/site-frame";

export const Route = createFileRoute("/download")({
  head: () => ({
    meta: [
      { title: "Download · Chess Assistant" },
      {
        name: "description",
        content:
          "Download Chess Assistant v2.5.2 for iOS 17. The package is the public GitHub release file ChessAssistant_v2.5.2_Chess4.10.22_ios17.ipa.",
      },
    ],
  }),
  component: DownloadPage,
});

const IPA_URL =
  "https://github.com/epic0001/chess-assistant/releases/download/v2.5.2/ChessAssistant_v2.5.2_Chess4.10.22_ios17.ipa";
const RELEASE_URL = "https://github.com/epic0001/chess-assistant/releases/tag/v2.5.2";
const FILE_NAME = "ChessAssistant_v2.5.2_Chess4.10.22_ios17.ipa";

const FACTS = [
  { label: "Version", value: "2.5.2" },
  { label: "Platform", value: "iOS 17" },
  { label: "Chess app", value: "4.10.22" },
  { label: "Size", value: "262 MB" },
] as const;

function DownloadPage() {
  return (
    <SiteFrame>
      <main className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <p className="text-xs font-medium tracking-widest text-gold uppercase">Download</p>
        <h1 className="mt-3 font-display text-4xl text-fg sm:text-5xl">Get Chess Assistant</h1>
        <p className="mt-4 max-w-2xl text-muted">
          Version 2.5.2 for iOS 17, built against Chess 4.10.22. The button opens the release file
          on GitHub and the browser saves the package. It does not open a preview page.
        </p>

        <section className="card mt-10 p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="min-w-0">
              <p className="text-xs font-medium tracking-widest text-gold uppercase">GitHub release</p>
              <h2 className="mt-3 font-display text-3xl text-fg">iOS 17 package</h2>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a href={IPA_URL} className="btn btn-primary" rel="noopener noreferrer">
                <Download className="size-4" aria-hidden="true" />
                Download IPA
              </a>
              <a
                href={RELEASE_URL}
                className="btn btn-ghost"
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="size-4" aria-hidden="true" />
                View on GitHub
              </a>
            </div>
          </div>
          <p className="mt-6 max-w-xl break-all font-medium text-fg">{FILE_NAME}</p>
          <p className="mt-2 text-sm text-muted">
            Public asset on epic0001/chess-assistant, tag v2.5.2. Published 26 August 2026.
          </p>

          <dl className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {FACTS.map((fact) => (
              <div key={fact.label} className="readout px-4 py-3">
                <dt className="text-xs font-medium tracking-widest text-faint uppercase">{fact.label}</dt>
                <dd className="mt-1 font-display text-2xl text-fg">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-6 text-sm text-muted">
            SHA-256{" "}
            <span className="break-all text-fg">
              ea20dc51b3a2dfa44f22cb03f079aeaeaa0306aa79f1376464a8d0b9bfb799f5
            </span>
          </p>
        </section>
      </main>
    </SiteFrame>
  );
}
