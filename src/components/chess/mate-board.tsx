import { Piece } from "@/components/chess/piece";

const FILES = ["a", "b", "c", "d", "e", "f", "g", "h"] as const;

type Tone = "w" | "b";
type Kind = "k" | "q" | "r" | "b" | "n" | "p";

const PIECES: Record<string, { tone: Tone; kind: Kind }> = {
  a8: { tone: "b", kind: "r" },
  c8: { tone: "b", kind: "b" },
  d8: { tone: "b", kind: "q" },
  g8: { tone: "b", kind: "k" },
  a7: { tone: "b", kind: "p" },
  b7: { tone: "b", kind: "p" },
  f7: { tone: "b", kind: "p" },
  g7: { tone: "b", kind: "p" },
  h7: { tone: "b", kind: "p" },
  c6: { tone: "b", kind: "n" },
  f6: { tone: "b", kind: "n" },
  d5: { tone: "b", kind: "p" },
  c4: { tone: "b", kind: "b" },
  a2: { tone: "w", kind: "p" },
  b2: { tone: "w", kind: "p" },
  c2: { tone: "w", kind: "p" },
  d2: { tone: "w", kind: "p" },
  f2: { tone: "w", kind: "p" },
  g2: { tone: "w", kind: "p" },
  h2: { tone: "w", kind: "p" },
  e1: { tone: "b", kind: "r" },
  g1: { tone: "w", kind: "k" },
};

const NAMES: Record<Kind, string> = {
  k: "king",
  q: "queen",
  r: "rook",
  b: "bishop",
  n: "knight",
  p: "pawn",
};

export function MateBoard() {
  return (
    <figure className="board-shell p-3 sm:p-4">
      <div className="mb-3 flex items-start justify-between gap-3 px-1">
        <div>
          <p className="text-xs font-medium tracking-widest text-gold uppercase">Live analysis</p>
          <p className="mt-1 font-display text-lg text-fg">Back rank · Re1#</p>
        </div>
        <MateSeal />
      </div>

      <div className="flex items-stretch gap-2 sm:gap-3">
        <div className="eval-bar" aria-hidden="true">
          <span className="pt-1.5 text-center text-xs font-semibold text-gold-2">M</span>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex gap-1.5">
            <div className="flex w-4 shrink-0 flex-col" aria-hidden="true">
              {["8", "7", "6", "5", "4", "3", "2", "1"].map((rank) => (
                <span
                  key={rank}
                  className="flex flex-1 items-center justify-center text-xs text-faint tabular-nums"
                >
                  {rank}
                </span>
              ))}
            </div>

            <div className="relative aspect-square min-w-0 flex-1 overflow-hidden rounded-md">
              <div className="grid h-full w-full grid-cols-8 grid-rows-8">
                {Array.from({ length: 8 }, (_, row) =>
                  FILES.map((file, col) => {
                    const rank = 8 - row;
                    const sq = `${file}${rank}`;
                    const light = (col + rank) % 2 === 0;
                    const piece = PIECES[sq];
                    const from = sq === "e4";
                    const to = sq === "e1";
                    const king = sq === "g1";
                    const toneName = piece?.tone === "w" ? "white" : "black";
                    return (
                      <div
                        key={sq}
                        className={
                          "relative flex items-center justify-center " +
                          (light ? "bg-square-light " : "bg-square-dark ") +
                          (king ? "sq-king" : "")
                        }
                      >
                        {from ? <span className="pointer-events-none absolute inset-0 bg-gold/40" /> : null}
                        {to ? <span className="pointer-events-none absolute inset-0 bg-gold/55" /> : null}
                        {king ? <span className="pointer-events-none absolute inset-0 bg-gold/30" /> : null}
                        {piece ? <Piece kind={piece.kind} tone={piece.tone} /> : null}
                        {king ? <span className="mate-pip">#</span> : null}
                        <span className="sr-only">
                          {piece
                            ? `${sq}, ${toneName} ${NAMES[piece.kind]}${king ? ", checkmate" : ""}${to ? ", rook arrived from e4" : ""}`
                            : from
                              ? "e4, square the rook left"
                              : ""}
                        </span>
                      </div>
                    );
                  }),
                )}
              </div>

              <svg
                className="pointer-events-none absolute inset-0 h-full w-full"
                viewBox="0 0 8 8"
                aria-hidden="true"
              >
                <defs>
                  <marker
                    id="mate-head"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="0.55"
                    markerHeight="0.55"
                    markerUnits="userSpaceOnUse"
                    orient="auto"
                  >
                    <path d="M0 0 L10 5 L0 10 Z" fill="var(--color-gold-2)" />
                  </marker>
                </defs>
                <line
                  x1="4.5"
                  y1="4.5"
                  x2="4.5"
                  y2="7.2"
                  stroke="var(--color-ink)"
                  strokeWidth="0.26"
                  strokeLinecap="round"
                  opacity="0.55"
                />
                <line
                  className="mate-arrow"
                  x1="4.5"
                  y1="4.5"
                  x2="4.5"
                  y2="7.2"
                  stroke="var(--color-gold-2)"
                  strokeWidth="0.16"
                  strokeLinecap="round"
                  markerEnd="url(#mate-head)"
                />
              </svg>
            </div>
          </div>

          <div className="mt-1 flex pl-5" aria-hidden="true">
            {FILES.map((file) => (
              <span key={file} className="flex-1 text-center text-xs text-faint">
                {file}
              </span>
            ))}
          </div>
        </div>
      </div>
    </figure>
  );
}

function MateSeal() {
  return (
    <svg viewBox="0 0 86 86" className="size-16 shrink-0 sm:size-20" role="img" aria-label="Checkmate">
      <defs>
        <path id="seal-arc" d="M16 48 A 27 27 0 0 1 70 48" />
      </defs>
      <circle cx="43" cy="43" r="40" fill="var(--color-bg)" stroke="var(--color-gold)" strokeWidth="1.4" />
      <circle cx="43" cy="43" r="33.5" fill="none" stroke="var(--color-gold)" strokeWidth="0.6" opacity="0.65" />
      <text
        fill="var(--color-gold-2)"
        fontFamily="Outfit, sans-serif"
        fontSize="7.5"
        fontWeight="600"
        letterSpacing="2.4"
      >
        <textPath href="#seal-arc" startOffset="50%" textAnchor="middle">
          CHECKMATE
        </textPath>
      </text>
      <text
        x="43"
        y="50"
        textAnchor="middle"
        fill="var(--color-gold-2)"
        fontFamily="Fraunces, serif"
        fontSize="26"
      >
        #
      </text>
    </svg>
  );
}
