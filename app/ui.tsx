import Link from "next/link";
import { experience, facts, posts, profile, projects, skills } from "../content";
import { Arrow, GitHub } from "./icons";

export const primaryButton =
  "inline-flex h-11 items-center gap-2 rounded-button bg-ink px-5 text-sm font-medium text-canvas shadow-soft transition duration-200 hover:-translate-y-px hover:opacity-90";
export const button =
  "inline-flex h-11 items-center gap-2 rounded-button border border-line bg-raised px-5 text-sm font-medium transition duration-200 hover:-translate-y-px hover:border-line-strong";
export const chip =
  "inline-flex items-center gap-1.5 rounded-chip border border-line bg-raised px-2.5 py-1 font-mono text-xs text-muted";
export const panel = "rounded-panel border border-line bg-raised";

export const stagger = (i: number) => ({ "--i": i }) as React.CSSProperties;

const monthIndex = (ym: string | null) => {
  const d = ym ? new Date(`${ym}-01T00:00:00Z`) : new Date();
  return d.getUTCFullYear() * 12 + d.getUTCMonth();
};

export const monthLabel = (ym: string | null) =>
  ym
    ? new Date(`${ym}-01T00:00:00Z`).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" })
    : "Present";

export function tenure(start: string, end: string | null) {
  const months = monthIndex(end) - monthIndex(start) + 1;
  const y = Math.floor(months / 12);
  const m = months % 12;
  return [y && `${y} yr${y > 1 ? "s" : ""}`, m && `${m} mo`].filter(Boolean).join(" ");
}

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

type Job = (typeof experience)[number];
const jobStart = (job: Job) => job.roles[job.roles.length - 1].start;
const jobEnd = (job: Job) => job.roles[0].end;

export function PageHeader({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="relative isolate">
      <div aria-hidden="true" className="field -top-36 -right-24 bottom-auto -left-24 h-[34rem]" />
      <p className={`rise ${chip}`} style={stagger(0)}>
        {eyebrow}
      </p>
      <h1 className="rise display mt-5 max-w-4xl text-[clamp(2.5rem,6vw,4.5rem)]" style={stagger(1)}>
        {title}
      </h1>
      {intro && (
        <p className="rise mt-5 max-w-2xl text-lg leading-relaxed text-muted" style={stagger(2)}>
          {intro}
        </p>
      )}
      {children && (
        <div className="rise mt-7" style={stagger(3)}>
          {children}
        </div>
      )}
    </header>
  );
}

export function MoreLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="group inline-flex h-9 items-center gap-1.5 rounded-button border border-line bg-raised px-3.5 text-sm transition-colors hover:border-line-strong"
    >
      {label}
      <Arrow className="size-3.5 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

export function Section({
  label,
  title,
  more,
  children,
}: {
  label: string;
  title: string;
  more?: { href: string; label: string };
  children: React.ReactNode;
}) {
  return (
    <section className="reveal mt-28 print:mt-8 print:break-inside-avoid-page">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs text-accent">{label}</p>
          <h2 className="display mt-2 text-3xl sm:text-4xl">{title}</h2>
        </div>
        {more && <MoreLink {...more} />}
      </div>
      <div className="mt-8 print:mt-4">{children}</div>
    </section>
  );
}

export function Bullets({ items, className = "mt-4 space-y-2.5" }: { items: string[]; className?: string }) {
  if (!items.length) return null;
  return (
    <ul className={className}>
      {items.map((b) => (
        <li key={b} className="flex gap-3 leading-relaxed">
          <span aria-hidden="true" className="mt-[0.65em] size-1.5 shrink-0 rounded-full bg-accent/70" />
          <span>{b}</span>
        </li>
      ))}
    </ul>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <li key={t} className="rounded-chip bg-sunken px-2.5 py-1 text-[13px]">
          {t}
        </li>
      ))}
    </ul>
  );
}

function Metrics({
  items,
  notes = false,
  className = "",
}: {
  items: { value: string; label: string; note: string }[];
  notes?: boolean;
  className?: string;
}) {
  if (!items.length) return null;
  return (
    <div className={`flex flex-wrap gap-x-10 gap-y-5 ${className}`}>
      {items.map((m) => (
        <div key={m.label}>
          <p className="font-mono text-2xl tabular-nums">{m.value}</p>
          <p className="eyebrow mt-1">{m.label}</p>
          {notes && m.note && <p className="mt-1 text-xs text-muted">{m.note}</p>}
        </div>
      ))}
    </div>
  );
}

export function ProfileCard({ experienceLabel }: { experienceLabel: string }) {
  const fields: [string, string | string[]][] = [
    ["name", profile.name],
    ["role", profile.role],
    ["company", profile.company],
    ["experience", experienceLabel],
    ["stack", profile.stack],
    ["focus", facts[2].value],
    ["location", profile.location],
  ];
  const str = (s: string) => <span className="text-accent">{`"${s}"`}</span>;
  return (
    <div className="glass overflow-hidden rounded-panel">
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 font-mono text-xs">
        <span className="flex items-center gap-2">
          <span className="rounded-md bg-accent-soft px-1.5 py-0.5 font-semibold text-accent">GET</span>
          <span>
            <span className="text-muted">/v1/</span>
            {profile.name.split(" ")[0].toLowerCase()}
          </span>
        </span>
        <span className="flex items-center gap-1.5 text-ok">
          <span className="size-1.5 rounded-full bg-ok" />
          200 OK
        </span>
      </div>
      <pre className="px-5 py-4 font-mono text-[13px] leading-7 break-words whitespace-pre-wrap">
        <code>
          <span className="text-muted">{"{"}</span>
          {"\n"}
          {fields.map(([k, v], i) => (
            <span key={k}>
              {"  "}
              <span>{`"${k}"`}</span>
              <span className="text-muted">: </span>
              {Array.isArray(v) ? (
                <>
                  <span className="text-muted">[</span>
                  {v.map((s, j) => (
                    <span key={s}>
                      {str(s)}
                      {j < v.length - 1 && <span className="text-muted">, </span>}
                    </span>
                  ))}
                  <span className="text-muted">]</span>
                </>
              ) : (
                str(v)
              )}
              {i < fields.length - 1 && <span className="text-muted">,</span>}
              {"\n"}
            </span>
          ))}
          <span className="text-muted">{"}"}</span>
          <span className="caret" />
        </code>
      </pre>
    </div>
  );
}

export function StackMarquee() {
  const items = [...new Set(skills.flatMap((s) => s.items))];
  const list = (dup: boolean) => (
    <ul aria-hidden={dup || undefined} className={`flex shrink-0 items-center ${dup ? "marquee-dup" : ""}`}>
      {items.map((t) => (
        <li
          key={t}
          className="flex items-center gap-8 pr-8 font-mono text-xs tracking-[0.12em] whitespace-nowrap text-muted uppercase"
        >
          {t}
          <span aria-hidden="true" className="size-1 rounded-full bg-line-strong" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee py-1">
      <div className="marquee-track">
        {list(false)}
        {list(true)}
      </div>
    </div>
  );
}

export function FeaturedProjects() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {projects
        .filter((p) => p.featured)
        .map((p) => (
          <Link
            key={p.slug}
            href={`/projects#${p.slug}`}
            className={`group reveal flex flex-col ${panel} p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-accent/40 sm:p-7`}
          >
            <div className="flex items-center justify-between gap-3">
              <span className={chip}>
                <span className="size-1.5 rounded-full bg-accent" />
                {p.status}
              </span>
              <Arrow className="size-4 -rotate-45 text-muted transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
            </div>
            <h3 className="display mt-10 text-2xl sm:text-[1.75rem]">{p.title}</h3>
            <p className="mt-3 leading-relaxed text-muted">{p.tagline}</p>
            <Metrics items={p.metrics} className="mt-auto pt-8" />
          </Link>
        ))}
    </div>
  );
}

export function ProjectDetails() {
  return (
    <div className="space-y-4">
      {projects.map((p) => (
        <article
          key={p.slug}
          id={p.slug}
          className={`reveal grid scroll-mt-28 gap-6 ${panel} p-6 sm:p-8 md:grid-cols-12 md:gap-8`}
        >
          <div className="flex flex-wrap items-start gap-2 md:col-span-3 md:flex-col">
            <span className={chip}>
              <span className="size-1.5 rounded-full bg-accent" />
              {p.status}
            </span>
            <span className="font-mono text-xs text-muted md:mt-2">{p.year}</span>
            {p.link && (
              <a
                href={p.link}
                aria-label={`${p.title} source`}
                className="flex size-8 items-center justify-center rounded-button text-muted hover:bg-sunken hover:text-ink"
              >
                <GitHub />
              </a>
            )}
          </div>
          <div className="min-w-0 md:col-span-9">
            <h2 className="display text-3xl sm:text-4xl">{p.title}</h2>
            <p className="mt-4 max-w-3xl text-lg leading-snug">{p.tagline}</p>
            <div className="mt-5 max-w-2xl space-y-4 leading-relaxed text-muted">
              {p.description.map((d) => (
                <p key={d}>{d}</p>
              ))}
            </div>
            <Metrics items={p.metrics} notes className="mt-8" />
            <div className="mt-8">
              <Tags items={p.tags} />
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export function ExperienceSummary() {
  return (
    <div className={`${panel} divide-y divide-line overflow-hidden`}>
      {experience.map((job) => (
        <Link
          key={job.company}
          href="/experience"
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-5 transition-colors hover:bg-sunken/60"
        >
          <div className="min-w-0">
            <p className="flex items-center gap-2 font-medium">
              {job.company}
              {!jobEnd(job) && <span className="pulse size-1.5 rounded-full bg-ok" />}
            </p>
            <p className="mt-0.5 text-sm text-muted">{job.roles[0].title}</p>
          </div>
          <p className="font-mono text-xs text-muted tabular-nums">
            {monthLabel(jobStart(job))} – {monthLabel(jobEnd(job))} · {tenure(jobStart(job), jobEnd(job))}
          </p>
        </Link>
      ))}
    </div>
  );
}

export function ExperienceDetails() {
  return (
    <ol className="relative space-y-5 before:absolute before:top-8 before:bottom-8 before:left-[7px] before:w-px before:bg-line">
      {experience.map((job) => {
        const current = !jobEnd(job);
        return (
          <li key={job.company} className="reveal relative pl-9">
            <span
              aria-hidden="true"
              className={`absolute top-8 left-0 size-[15px] rounded-full border-[3px] border-canvas ${current ? "pulse bg-ok" : "bg-line-strong"}`}
            />
            <article className={`${panel} p-6 sm:p-8`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="display text-2xl sm:text-3xl">{job.company}</h2>
                  {job.note && <p className="mt-1.5 text-sm text-muted">{job.note}</p>}
                </div>
                <span className={chip}>
                  {tenure(jobStart(job), jobEnd(job))}
                  {current && <span className="text-ok">· current</span>}
                </span>
              </div>
              <div className="mt-6 space-y-8">
                {job.roles.map((role) => (
                  <div key={role.title + role.start}>
                    <h3 className="text-lg font-medium">{role.title}</h3>
                    <p className="mt-1 font-mono text-xs text-muted">
                      {monthLabel(role.start)} – {monthLabel(role.end)} · {role.location}
                    </p>
                    <Bullets items={role.bullets} className="mt-4 max-w-3xl space-y-3" />
                  </div>
                ))}
              </div>
            </article>
          </li>
        );
      })}
    </ol>
  );
}

export function Practice() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {skills.map((s) => (
        <div key={s.group} className={`reveal ${panel} p-5`}>
          <p className="eyebrow">{s.group}</p>
          <div className="mt-4">
            <Tags items={s.items} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function PostList() {
  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <Link
          key={post.slug}
          href={`/writing/${post.slug}`}
          className={`group reveal block ${panel} p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/40 sm:p-8`}
        >
          <div className="flex items-center justify-between gap-3">
            <time dateTime={post.date} className="font-mono text-xs text-muted">
              {formatDate(post.date)}
            </time>
            <Arrow className="size-4 -rotate-45 text-muted transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
          </div>
          <h2 className="display mt-4 text-2xl sm:text-3xl">{post.title}</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-muted">{post.summary}</p>
          <div className="mt-6">
            <Tags items={post.tags} />
          </div>
        </Link>
      ))}
    </div>
  );
}
