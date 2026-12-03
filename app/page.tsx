import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { profile } from "../content";
import { DotField } from "./dotfield";
import { pageMeta } from "./seo";
import { Arrow, brandIcons, FileText, Mail } from "./icons";
import {
  button,
  ExperienceSummary,
  FeaturedProjects,
  Practice,
  primaryButton,
  ProfileCard,
  Section,
  StackMarquee,
  stagger,
} from "./ui";

const homeExperience = "6+ years";
const homeIntro = profile.intro.replace(/\d+\+ years/, homeExperience);

export const metadata: Metadata = pageMeta("/", undefined, homeIntro);

export default function Home() {
  return (
    <>
      <section className="relative isolate">
        <div aria-hidden="true" className="field -top-44 -right-24 bottom-auto -left-24 h-[46rem]" />
        <div aria-hidden="true" className="glow -top-56 -right-40" />
        <div aria-hidden="true" className="glow top-48 -left-72 opacity-70 [animation-delay:-8s]" />
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p
              className="rise inline-flex items-center gap-2.5 rounded-full border border-line bg-raised/80 py-1 pr-4 pl-1 text-sm text-muted shadow-soft"
              style={stagger(0)}
            >
              <span className="relative shrink-0">
                <Image
                  src={profile.photo}
                  alt={profile.name}
                  width={64}
                  height={64}
                  priority
                  className="size-8 rounded-full object-cover object-[50%_22%]"
                />
                <span className="pulse absolute -right-0.5 -bottom-0.5 size-2.5 rounded-full border-2 border-raised bg-ok" />
              </span>
              <span className="flex flex-col leading-tight sm:flex-row sm:items-center sm:gap-2">
                <span className="font-medium text-ink">{profile.name}</span>
                <span aria-hidden="true" className="hidden sm:inline">
                  ·
                </span>
                <span className="text-[13px] sm:text-sm">
                  {profile.role} at {profile.company}
                </span>
              </span>
            </p>
            <h1 className="rise display mt-6 text-[clamp(2.2rem,4.8vw,4rem)]" style={stagger(1)}>
              {profile.headline}
            </h1>
            <p className="rise mt-6 max-w-xl text-lg leading-relaxed text-muted" style={stagger(2)}>
              {homeIntro}
            </p>
            <div className="rise mt-8 flex flex-wrap items-center gap-3" style={stagger(3)}>
              <Link href="/resume" className={primaryButton}>
                <FileText />
                Résumé
              </Link>
              <a href={`mailto:${profile.email}`} className={button}>
                <Mail />
                Get in touch
              </a>
              {profile.links.map((l) => {
                const Icon = brandIcons[l.icon];
                return (
                  <a
                    key={l.href}
                    href={l.href}
                    aria-label={l.label}
                    className="flex size-11 items-center justify-center rounded-button text-muted transition-colors hover:bg-sunken hover:text-ink"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>
          <div className="rise min-w-0 lg:col-span-5" style={stagger(4)}>
            <ProfileCard experienceLabel={homeExperience} />
          </div>
        </div>
      </section>

      <div className="reveal mt-24 border-y border-line py-7">
        <p className="eyebrow mb-5 text-center">Tools I ship with</p>
        <StackMarquee />
      </div>

      <Section label="/projects" title="Selected work" more={{ href: "/projects", label: "All work" }}>
        <FeaturedProjects />
      </Section>
      <Section label="/experience" title="Experience" more={{ href: "/experience", label: "Full history" }}>
        <ExperienceSummary />
      </Section>
      <Section label="/about" title="Toolkit" more={{ href: "/about", label: "About me" }}>
        <Practice />
      </Section>

      <section className="reveal relative isolate mt-28 overflow-hidden rounded-panel border border-line bg-raised px-6 py-16 text-center shadow-soft sm:px-12 sm:py-20">
        <DotField />
        <div aria-hidden="true" className="glow -top-64 left-1/2 -translate-x-1/2" />
        <h2 className="display mx-auto max-w-2xl text-3xl sm:text-5xl">
          Have a .NET, Angular or AI project in mind?
        </h2>
        <p className="mx-auto mt-4 max-w-md text-muted">Email is the quickest way to reach me.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={`mailto:${profile.email}`} className={primaryButton}>
            <Mail />
            Email me
          </a>
          {profile.links.map((l) => (
            <a key={l.href} href={l.href} className={button}>
              {l.label}
              <Arrow className="size-3.5 -rotate-45" />
            </a>
          ))}
        </div>
        <p className="mt-5 font-mono text-xs text-muted select-all">{profile.email}</p>
      </section>
    </>
  );
}
