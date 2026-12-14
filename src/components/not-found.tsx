import { Link } from "@tanstack/react-router";
import { SiteFrame } from "@/components/site-frame";

export function NotFound() {
  return (
    <SiteFrame>
      <main className="mx-auto max-w-xl px-5 py-24 text-center">
        <p className="text-xs font-medium tracking-widest text-gold uppercase">404</p>
        <h1 className="mt-3 font-display text-4xl text-fg">That square is empty</h1>
        <p className="mt-3 text-muted">This page is not on the board.</p>
        <Link to="/" className="btn btn-primary mt-8">
          Back to main
        </Link>
      </main>
    </SiteFrame>
  );
}
