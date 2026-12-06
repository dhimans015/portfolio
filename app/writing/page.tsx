import type { Metadata } from "next";
import { pageMeta } from "../seo";

export const metadata: Metadata = {
  ...pageMeta("/writing", "Writing", "Private Writing on Saurabh Kumar’s portfolio."),
  robots: { index: false, follow: false },
};

export default async function Writing({searchParams}: {searchParams: Promise<{invalid?: string}>}) {
  const invalid = (await searchParams).invalid === "1";
  return (
    <section className="relative mx-auto max-w-2xl">
      <div className="rounded-panel border border-line bg-raised px-6 py-8 shadow-soft sm:px-10 sm:py-12">
        <p className="eyebrow">Portfolio / Private</p>
        <h1 className="display mt-4 text-5xl sm:text-6xl">Writing</h1>
        <p className="mt-4 text-muted">Enter your password to open this space.</p>
        <form action="/writing/access" method="post" className="mt-8 grid max-w-md gap-3">
          <input type="hidden" name="intent" value="unlock" />
          <label htmlFor="writing-password" className="text-sm font-semibold">Password</label>
          <input id="writing-password" name="password" type="password" autoComplete="current-password"
            required maxLength={256} aria-invalid={invalid || undefined} aria-describedby={invalid ? "writing-error" : undefined}
            className="rounded-button border border-line-strong bg-canvas px-3.5 py-3 text-ink" />
          {invalid && <p id="writing-error" role="alert" className="text-sm text-muted">That password didn’t match.</p>}
          <button className="mt-2 rounded-button bg-ink px-5 py-3 text-sm font-semibold text-canvas hover:opacity-85">Unlock Writing</button>
        </form>
      </div>
    </section>
  );
}
