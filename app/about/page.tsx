import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { about, badges, certifications, credlyProfile, education, facts, profile } from "../../content";
import { FileText } from "../icons";
import { pageMeta } from "../seo";
import { button, PageHeader, panel, Practice, Section } from "../ui";

export const metadata: Metadata = pageMeta("/about", "About", about.paragraphs[0]);

export default function About() {
  return (
    <>
      <PageHeader eyebrow="About" title={about.title} />
      <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="max-w-2xl space-y-5 text-lg leading-relaxed lg:max-w-none lg:py-1.5 lg:pr-4">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <aside className="relative lg:min-h-[30rem]">
          <div className="glass mx-auto flex max-w-sm flex-col rounded-panel p-3 lg:absolute lg:inset-0 lg:max-w-none">
            <div className="relative aspect-4/5 overflow-hidden rounded-[14px] bg-sunken lg:aspect-auto lg:min-h-0 lg:flex-1">
              <Image
                src={profile.photo}
                alt={profile.name}
                fill
                priority
                sizes="(min-width: 1024px) 24rem, 24rem"
                className="object-cover object-[50%_20%]"
              />
            </div>
            <div className="px-3 pt-4 pb-0.5">
            <p className="eyebrow">At a glance</p>
            <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3.5 text-sm">
              {[
                [facts[0].label, facts[0].value, true],
                [facts[1].label, facts[1].value, false],
                ["Based in", profile.location, false],
                [facts[2].label, facts[2].value, true],
              ].map(([label, value, wide]) => (
                <div key={String(label)} className={wide ? "col-span-2" : ""}>
                  <dt className="text-xs text-muted">{label}</dt>
                  <dd className="mt-0.5 font-medium">{value}</dd>
                </div>
              ))}
            </dl>
            <Link href="/resume" className={`${button} mt-5 w-full justify-center`}>
              <FileText />
              Resume
            </Link>
            </div>
          </div>
        </aside>
      </div>

      <Section label="Toolkit" title="What I work with">
        <Practice />
      </Section>

      <Section label="Education" title="Where I studied">
        <div className={`${panel} divide-y divide-line`}>
          {education.map((e) => (
            <div key={e.school} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-5">
              <div className="min-w-0">
                <p className="font-medium">{e.school}</p>
                <p className="mt-0.5 text-sm text-muted">{e.degree}</p>
              </div>
              <span className="font-mono text-xs text-muted">{e.period}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section label="Certifications" title="Credentials">
        <ul className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-4">
          {badges.map((b) => (
            <li key={b.name + b.level} className="reveal">
              <a
                href={b.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${b.name} ${b.level}, verify on Credly`}
                className="group flex flex-col items-center text-center"
              >
                <Image
                  src={b.image}
                  alt=""
                  width={240}
                  height={240}
                  sizes="(min-width: 640px) 9rem, 7rem"
                  className="size-28 object-contain transition duration-300 group-hover:-translate-y-1 group-hover:rotate-[-3deg] sm:size-36"
                />
                <p className="mt-5 text-[15px] leading-snug font-medium transition-colors group-hover:text-accent">
                  {b.name}
                </p>
                <p className="mt-0.5 text-sm text-muted">{b.level}</p>
                <p className="mt-2 font-mono text-xs text-muted">{b.status}</p>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-center">
          <a
            href={credlyProfile}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink"
          >
            <span className="underline decoration-line-strong underline-offset-4">
              Verify all badges on Credly
            </span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            >
              <path d="M14 4h6v6M20 4 10 14" />
              <path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6" />
            </svg>
          </a>
        </p>
        <ul className={`${panel} mt-8 divide-y divide-line`}>
          {certifications.map((c) => (
            <li key={c.name} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-4">
              <p className="text-sm">
                {c.name} <span className="text-muted">· {c.issuer}</span>
              </p>
              <span className="font-mono text-xs text-muted">{c.date}</span>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
