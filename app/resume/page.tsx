import type { Metadata } from "next";
import { Source_Sans_3 } from "next/font/google";
import { badges, certifications, education, experience, profile, skills } from "../../content";
import { PrintButton } from "../client";
import { LinkedIn, Mail, Pin } from "../icons";
import { pageMeta } from "../seo";
import { monthLabel, PageHeader, panel, Section } from "../ui";

export const metadata: Metadata = pageMeta("/resume", "Resume", `One-page résumé for ${profile.name}, ${profile.seoTitle}.`);

const source = Source_Sans_3({ subsets: ["latin"], weight: ["400", "600", "700"] });

const blue = "text-[#00539b]";

const summary = `Software engineer with 5+ years of experience building web applications and APIs with ASP.NET Core, Web API, Angular and SQL Server. Currently an Analyst Programmer at Xceedance. Previously a backend developer on US financial-services products at Tata Consultancy Services, and before that delivered 14+ enterprise websites on Umbraco CMS at Grazitti Interactive. Anthropic-certified Claude developer with a focus on generative and agentic AI.`;

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-5 mb-1.5 flex items-end gap-3">
      <h2 className={`text-[1.28rem] leading-none font-bold ${blue}`}>{children}</h2>
      <span aria-hidden="true" className="mb-[3px] flex-1 border-t border-[#00539b]" />
    </div>
  );
}

function Entry({
  title,
  detail,
  right,
  children,
}: {
  title: string;
  detail?: string;
  right?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-0.5 px-[7px] py-[5px] break-inside-avoid">
      <div className="min-w-0">
        <p>
          <span className="font-bold">{title}</span>
          {detail && <span>, {detail}</span>}
        </p>
        {children}
      </div>
      {right && <div className="text-right">{right}</div>}
    </div>
  );
}

function Bullets({ items }: { items: string[] }) {
  if (!items.length) return null;
  return (
    <ul className="mt-1 ml-[30px] space-y-[3px]">
      {items.map((b) => (
        <li key={b} className="relative pl-5 before:absolute before:left-0 before:content-['•']">
          {b}
        </li>
      ))}
    </ul>
  );
}

export default function Resume() {
  const skillList = [...new Set(skills.flatMap((s) => s.items))].join(", ");
  const linkedin = profile.links[0].href.replace(/^https:\/\/(www\.)?linkedin\.com\/in\//, "").replace(/\/$/, "");
  return (
    <>
      <div className="print:hidden">
        <PageHeader eyebrow="Resume" title="The one-page version" intro={profile.intro}>
          <div className="flex flex-wrap items-center gap-4">
            <PrintButton />
            <p className="text-xs text-muted">Choose “Save as PDF” in the print dialog.</p>
          </div>
        </PageHeader>

        <Section label="Experience" title="Where I've worked">
          <div className={`${panel} divide-y divide-line`}>
            {experience.flatMap((job) =>
              job.roles.map((role) => (
                <div key={job.company + role.title} className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h3 className="font-medium">
                      {role.title}, {job.company}
                    </h3>
                    <p className="font-mono text-xs text-muted">
                      {monthLabel(role.start)} – {monthLabel(role.end)} · {role.location}
                    </p>
                  </div>
                  {role.bullets.length > 0 && (
                    <ul className="mt-3 max-w-3xl space-y-1.5 border-l border-line pl-4 text-sm leading-relaxed text-muted">
                      {role.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              )),
            )}
          </div>
        </Section>

        <Section label="Skills" title="Toolkit">
          <dl className="space-y-2 text-sm leading-relaxed">
            {skills.map((s) => (
              <div key={s.group} className="flex flex-wrap gap-x-2">
                <dt className="font-medium">{s.group}:</dt>
                <dd className="text-muted">{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section label="Education" title="Education & certifications">
          <ul className="space-y-3 text-sm leading-relaxed">
            {education.map((e) => (
              <li key={e.school}>
                <span className="font-medium">{e.degree}</span>
                <span className="text-muted">
                  {" "}
                  · {e.school} · {e.period}
                </span>
              </li>
            ))}
            {badges.map((b) => (
              <li key={b.name + b.level}>
                <span className="font-medium">
                  {b.name} — {b.level}
                </span>
                <span className="text-muted">
                  {" "}
                  · {b.issuer} · {b.status}
                </span>
              </li>
            ))}
            {certifications.map((c) => (
              <li key={c.name}>
                <span className="font-medium">{c.name}</span>
                <span className="text-muted">
                  {" "}
                  · {c.issuer} · {c.date}
                </span>
              </li>
            ))}
          </ul>
        </Section>
      </div>

      <article
        className={`${source.className} hidden p-[10mm] text-[12.3px] leading-[1.36] text-[#111] print:block`}
      >
        <header className="text-center">
          <h1 className={`text-[2.55rem] leading-tight font-bold ${blue}`}>{profile.name}</h1>
          <p className={`mt-1.5 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[0.95em] ${blue}`}>
            <span className="inline-flex items-center gap-1.5">
              <Pin className="size-3.5" />
              {profile.location}
            </span>
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-1.5">
              <Mail className="size-3.5" />
              {profile.email}
            </a>
            <a href={profile.links[0].href} className="inline-flex items-center gap-1.5">
              <LinkedIn className="size-3.5" />
              {linkedin}
            </a>
          </p>
        </header>

        <Heading>Summary</Heading>
        <p className="px-[7px]">{summary}</p>

        <Heading>Education</Heading>
        {education.map((e) => (
          <Entry key={e.school} title={e.degree.split(",")[0]} detail={`${e.school}${e.degree.includes(",") ? ", " + e.degree.split(",").slice(1).join(",").trim() : ""}`} right={e.period} />
        ))}

        <Heading>Professional Experience</Heading>
        {experience.flatMap((job) =>
          job.roles.map((role) => (
            <Entry
              key={job.company + role.title}
              title={job.company}
              detail={role.title}
              right={
                <>
                  <p>{role.location.replace(" · Hybrid", "")}</p>
                  <p>
                    {monthLabel(role.start)} – {monthLabel(role.end)}
                  </p>
                </>
              }
            >
              <Bullets items={role.bullets} />
            </Entry>
          )),
        )}

        <Heading>Certifications</Heading>
        {badges.map((b) => (
          <Entry
            key={b.name + b.level}
            title={`${b.name}: ${b.level}`}
            detail={b.issuer}
            right={
              <a href={b.href} className={blue}>
                {b.status} ↗
              </a>
            }
          />
        ))}
        {certifications.map((c) => (
          <Entry key={c.name} title={c.name} detail={c.issuer} right={c.date} />
        ))}

        <Heading>Technical Skills</Heading>
        <p className="px-[7px]">{skillList}.</p>
      </article>
    </>
  );
}
