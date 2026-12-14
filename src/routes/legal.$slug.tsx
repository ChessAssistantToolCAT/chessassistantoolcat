import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { legalBySlug, legalDocs } from "@/data/legal";
import { SiteFrame } from "@/components/site-frame";

const PAGE_COUNT = 6;

export const Route = createFileRoute("/legal/$slug")({
  validateSearch: (search: Record<string, unknown>) => {
    const raw = Number(search.page);
    const page = Number.isInteger(raw) && raw >= 1 && raw <= PAGE_COUNT ? raw : 1;
    return { page };
  },
  beforeLoad: ({ params }) => {
    if (!legalBySlug[params.slug]) throw notFound();
  },
  head: ({ params }) => {
    const doc = legalBySlug[params.slug];
    return {
      meta: [
        {
          title: doc ? `${doc.title} · Chess Assistant` : "Legal · Chess Assistant",
        },
      ],
    };
  },
  component: LegalPage,
});

function LegalPage() {
  const { slug } = Route.useParams();
  const { page } = Route.useSearch();
  const doc = legalBySlug[slug];
  if (!doc) throw notFound();
  const current = doc.pages[page - 1];

  return (
    <SiteFrame>
      <main id="legal-top" className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
        <p className="text-xs font-medium tracking-widest text-gold uppercase">{doc.label}</p>
        <h1 className="mt-3 font-display text-4xl text-fg sm:text-5xl">{doc.title}</h1>
        <p className="mt-4 text-sm text-faint">
          Page {page} of {PAGE_COUNT}
        </p>

        <article className="mt-10 border-t border-line pt-8">
          <h2 className="font-display text-3xl text-fg">{current.heading}</h2>
          <div className="mt-5 grid gap-4">
            {current.body.map((paragraph) => (
              <p key={paragraph} className="text-muted">
                {paragraph}
              </p>
            ))}
          </div>
        </article>

        <nav className="mt-10 flex flex-wrap items-center gap-2" aria-label="Pages">
          {doc.pages.map((item, index) => {
            const number = index + 1;
            const active = number === page;
            return (
              <Link
                key={item.heading}
                to="/legal/$slug"
                params={{ slug }}
                search={{ page: number }}
                resetScroll
                className={active ? "btn btn-primary min-w-11 px-0" : "btn btn-ghost min-w-11 px-0"}
                data-active={active ? "true" : "false"}
                aria-current={active ? "page" : undefined}
              >
                {number}
              </Link>
            );
          })}
        </nav>

        <div className="mt-4 flex gap-3">
          <Link
            to="/legal/$slug"
            params={{ slug }}
            search={{ page: Math.max(1, page - 1) }}
            resetScroll
            className={`btn btn-ghost${page === 1 ? " pointer-events-none opacity-40" : ""}`}
            aria-disabled={page === 1}
            tabIndex={page === 1 ? -1 : 0}
          >
            Previous
          </Link>
          <Link
            to="/legal/$slug"
            params={{ slug }}
            search={{ page: Math.min(PAGE_COUNT, page + 1) }}
            resetScroll
            className={`btn btn-primary${page === PAGE_COUNT ? " pointer-events-none opacity-40" : ""}`}
            aria-disabled={page === PAGE_COUNT}
            tabIndex={page === PAGE_COUNT ? -1 : 0}
          >
            Next
          </Link>
        </div>

        <nav className="mt-12 flex flex-wrap gap-x-4 gap-y-1 border-t border-line pt-6" aria-label="Legal">
          {legalDocs.map((item) => (
            <Link
              key={item.slug}
              to="/legal/$slug"
              params={{ slug: item.slug }}
              search={{ page: 1 }}
              resetScroll
              className={`inline-flex min-h-11 items-center text-sm ${item.slug === slug ? "text-fg" : "text-faint"}`}
              data-active={item.slug === slug ? "true" : "false"}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </main>
    </SiteFrame>
  );
}
