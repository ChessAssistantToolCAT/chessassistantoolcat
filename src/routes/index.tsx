import { createFileRoute, Link } from "@tanstack/react-router";
import { Brain, Cpu, GitCompare } from "lucide-react";
import { MateBoard } from "@/components/chess/mate-board";
import { SiteFrame } from "@/components/site-frame";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <SiteFrame>
      <main>
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-12 pb-6 md:px-8 md:pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,32rem)] lg:gap-14 lg:pt-16">
          <div>
            <p className="rise text-xs font-medium tracking-widest text-gold uppercase">
              Engine truth, human context
            </p>
            <h1 className="rise mt-4 font-display text-4xl leading-tight text-fg sm:text-5xl lg:text-6xl">
              Know the best move. Learn the human one.
            </h1>
            <p className="rise mt-5 max-w-xl text-lg text-muted" style={{ animationDelay: "80ms" }}>
              Chess Assistant runs Stockfish for exact calculation and MAIA for human-style
              prediction. Every position comes back with the move that wins, and the move a player
              at your level would actually find.
            </p>
            <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "160ms" }}>
              <Link to="/download" className="btn btn-primary">
                Download
              </Link>
              <a href="#method" className="btn btn-ghost">
                How it works
              </a>
            </div>
          </div>
          <div className="rise" style={{ animationDelay: "120ms" }}>
            <MateBoard />
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-3 px-5 pb-12 sm:grid-cols-2 md:px-8" aria-label="Engine and human readings">
          <div className="readout px-5 py-4">
            <p className="text-xs font-medium tracking-widest text-faint uppercase">Stockfish</p>
            <p className="mt-1 font-display text-3xl text-fg">Mate</p>
            <p className="mt-1 text-sm text-muted">
              Depth 32. Re1# is forced — the white king has no legal move.
            </p>
          </div>
          <div className="readout px-5 py-4">
            <p className="text-xs font-medium tracking-widest text-faint uppercase">MAIA · 1900</p>
            <p className="mt-1 font-display text-3xl text-fg tabular-nums">97%</p>
            <p className="mt-1 text-sm text-muted">
              Strong humans play the same rook. The engine move and the human move agree.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 pt-6 pb-16 md:px-8" aria-labelledby="board-heading">
          <div className="max-w-3xl">
            <h2 id="board-heading" className="font-display text-3xl text-fg sm:text-4xl">
              A mate you can see, read two ways
            </h2>
            <p className="mt-4 text-muted">
              Black has just played the rook from e4 to e1. Gold marks that move. The white king
              on g1 is in check along the first rank, and the pawns on f2, g2, and h2 seal every
              escape — checkmate. Stockfish reports mate at once. MAIA, set to a master-level
              human, gives the same rook the overwhelming share of the probability. When the two
              agree, the idea is both sound and natural. When they do not, the gap is the lesson.
            </p>
          </div>
        </section>

        <section id="method" className="border-t border-line">
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
            <p className="text-xs font-medium tracking-widest text-gold uppercase">How it works</p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl text-fg sm:text-4xl">
              One position. Two readings. Nothing hidden between them.
            </h2>
            <ol className="mt-10 grid gap-8 md:grid-cols-3">
              {STEPS.map((step) => (
                <li key={step.n} className="border-t border-line pt-5">
                  <p className="font-display text-sm text-gold tabular-nums">{step.n}</p>
                  <h3 className="mt-2 font-display text-2xl text-fg">{step.title}</h3>
                  <p className="mt-2 text-muted">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="features" className="border-t border-line">
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
            <h2 className="max-w-2xl font-display text-3xl text-fg sm:text-4xl">
              Calculation beside intuition
            </h2>
            <div className="mt-10 grid gap-4 lg:grid-cols-3">
              {FEATURES.map((feature) => (
                <article key={feature.title} className="card p-6">
                  <div className="icon-well">
                    <feature.icon className="size-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl text-fg">{feature.title}</h3>
                  <p className="mt-3 text-muted">{feature.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-line">
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-16 md:flex-row md:items-end md:justify-between md:px-8 md:py-20">
            <div className="max-w-xl">
              <h2 className="font-display text-3xl text-fg sm:text-4xl">
                Study the move you missed, not only the move that wins.
              </h2>
              <p className="mt-4 text-muted">
                The download is not live yet. The questions are. Start with what Stockfish
                calculates, what MAIA imitates, and how the two share a board.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/faq" className="btn btn-ghost">
                Read the FAQ
              </Link>
              <Link to="/download" className="btn btn-primary">
                Download
              </Link>
            </div>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}

const STEPS = [
  {
    n: "01",
    title: "Set the position",
    body: "Bring a game, a puzzle, or the board in front of you. The same squares are handed to both models. Nothing is rewritten to flatter either one.",
  },
  {
    n: "02",
    title: "Stockfish calculates",
    body: "A deep search returns the best move, a numeric evaluation, and the line that proves it — including a forced mate, stated as mate.",
  },
  {
    n: "03",
    title: "MAIA interprets",
    body: "A rating-matched policy marks the move a person of that strength would choose, and how crowded the alternatives were.",
  },
];

const FEATURES = [
  {
    title: "What Stockfish does",
    icon: Cpu,
    body: "Stockfish searches the tree of legal moves and cuts branches that cannot change the result. NNUE, a neural evaluator built to update as pieces move, scores what remains. You get a principal variation and a hard judgment: better, worse, or mate.",
  },
  {
    title: "What MAIA adds",
    icon: Brain,
    body: "MAIA is trained on human games, not on perfect play. It predicts the move a player at a chosen rating is likely to make — the tempting plan, the natural check, the mistake people at that level actually repeat. It does not pretend to be the strongest engine.",
  },
  {
    title: "How they share the board",
    icon: GitCompare,
    body: "The engine line and the human line sit in the same frame. Agreement means the right move is also a findable one. Disagreement is the square worth studying: correct and invisible, or familiar and wrong.",
  },
];
