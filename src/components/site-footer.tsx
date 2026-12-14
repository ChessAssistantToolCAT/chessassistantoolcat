import { Link } from "@tanstack/react-router";
import { legalDocs } from "@/data/legal";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-faint md:px-8">
        <p className="font-display text-base text-fg">Chess Assistant</p>
        <p className="max-w-2xl">
          Stockfish is an independent open-source engine. Chess Assistant is not affiliated with
          the Stockfish developers. The mark beside the name is the official Stockfish icon.
          Piece drawings follow the Cburnett Staunton set, CC BY-SA.
        </p>
        <nav className="flex flex-wrap gap-x-4 gap-y-1" aria-label="Legal">
          {legalDocs.map((doc) => (
            <Link
              key={doc.slug}
              to="/legal/$slug"
              params={{ slug: doc.slug }}
              search={{ page: 1 }}
              className="inline-flex min-h-11 items-center text-faint"
            >
              {doc.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
