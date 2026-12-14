import { createFileRoute } from "@tanstack/react-router";
import { FaqList } from "@/components/faq-list";
import { SiteFrame } from "@/components/site-frame";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ · Chess Assistant" },
      {
        name: "description",
        content:
          "What Stockfish is, how the engine searches, what MAIA predicts, and how Chess Assistant uses both.",
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <SiteFrame>
      <main className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
        <p className="text-xs font-medium tracking-widest text-gold uppercase">FAQ</p>
        <h1 className="mt-3 font-display text-4xl text-fg sm:text-5xl">Questions, answered plainly</h1>
        <p className="mt-4 max-w-xl text-muted">
          Stockfish, MAIA, and how Chess Assistant puts them on the same board. Open any question.
        </p>
        <div className="mt-10">
          <FaqList />
        </div>
      </main>
    </SiteFrame>
  );
}
