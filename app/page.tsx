import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { experience, profile, projects, skills } from "../content";
import { pageMeta } from "./seo";
import s from "./portfolio.module.css";

export const metadata: Metadata = pageMeta("/");

const chapters = [
  ["Index", "intro"],
  ["Selected work", "selected"],
  ["Experience", "career"],
  ["Toolkit", "toolkit"],
  ["Contact", "contact"],
] as const;

function Arrow({ outward = false }: { outward?: boolean }) {
  return <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    {outward ? <path d="M5 19 19 5M7 5h12v12"/> : <path d="M4 12h15m-6-6 6 6-6 6"/>}
  </svg>;
}

function Chapter({ id, number, label }: { id: string; number: string; label: string }) {
  return <div className={s.chapter}>
    <span><b>{number}</b> / {label}</span>
    <span className={s.chapterRule}/>
    <a aria-label={`Link to ${label}`} href={`#${id}`}>§</a>
  </div>;
}

function WorkIllustration({ index }: { index: number }) {
  return (
    <figure className={`${s.diagram} ${[s.copper, s.blue, s.green][index]}`} aria-hidden="true">
      <svg viewBox="0 0 460 230" fill="none">
        {index === 0 ? <>
          <path d="M45 114h68m82 0h77m-39 0V62h42m-42 52v53h42m100-105h38m-38 52h38m-38 53h38" stroke="currentColor" strokeOpacity=".45" strokeDasharray="4 5"/>
          <path d="M116 87h79v54h-79zM275 44h100v36H275zM275 96h100v36H275zM275 149h100v36H275z" stroke="currentColor" strokeWidth="1.2"/>
          <circle cx="45" cy="114" r="5" fill="currentColor"/><circle cx="233" cy="114" r="5" fill="currentColor"/>
          <g fill="currentColor" textAnchor="middle"><text x="155" y="119">CQRS</text><text x="325" y="67">COMMAND</text><text x="325" y="119">QUERY</text><text x="325" y="172">EVENT</text></g>
        </> : index === 1 ? <>
          <path d="M67 65h114v99H67zM279 65h114v99H279zM181 99h98M181 130h98" stroke="currentColor" strokeWidth="1.2"/>
          <path d="m270 94 9 5-9 5m-80 21-9 5 9 5M87 125h74m-74 12h63m149-12h74m-74 12h63" stroke="currentColor" strokeOpacity=".55"/>
          <g fill="currentColor" textAnchor="middle"><text x="124" y="105">REST API</text><text x="336" y="105">SQL DATA</text></g>
        </> : <>
          <path d="M83 59h294v112H83zM83 81h294M173 81v90M192 104h72v44h-72zM281 104h75v44h-75z" stroke="currentColor" strokeWidth="1.2"/>
          <path d="M99 68h4m7 0h4m7 0h4M101 106h50m-50 13h37m-37 13h44m-44 13h27" stroke="currentColor" strokeOpacity=".65"/>
          <g fill="currentColor" textAnchor="middle"><text x="228" y="130">CMS</text><text x="319" y="130">PAGES</text></g>
        </>}
      </svg>
      <figcaption><span>FIG. 0{index+1}</span><span>CONCEPT DIAGRAM</span></figcaption>
    </figure>
  );
}

export default function Home() {
  return (
    <div className={s.portfolio}>
      <section className={s.hero} id="intro" aria-labelledby="portfolio-title">
        <div className={s.heroCopy}>
          <p className={s.kicker}><i/> Portfolio of {profile.name}</p>
          <h1 id="portfolio-title">Software that<br className={s.heroBreak}/> <em>holds up.</em></h1>
          <p className={s.lead}>I build .NET services and Angular apps for real production environments. Currently an {profile.role} at <strong>{profile.company}</strong>, working on insurance data products.</p>
          <div className={s.actions}>
            <a className={s.primary} href="#selected">Explore my work <Arrow/></a>
            <Link className={s.secondary} href="/resume">View résumé <Arrow outward/></Link>
          </div>
        </div>
        <figure className={s.portrait}>
          <div className={s.photo}>
            <Image src={profile.photo} alt={profile.name} fill sizes="(max-width: 700px) 80vw, 330px" priority />
            <span className={s.photoIndex} aria-hidden="true">SK / 01</span>
          </div>
          <figcaption><span>{profile.name}</span><span>{profile.location}</span></figcaption>
        </figure>
      </section>

      <div className={s.indexRow}>
        <dl className={s.brief}>
          <div><dt>Experience</dt><dd>5+ years</dd></div>
          <div><dt>Core stack</dt><dd>.NET / Angular / SQL</dd></div>
          <div><dt>Exploring</dt><dd>Applied generative AI</dd></div>
        </dl>
        <nav aria-label="On this page" className={s.indexNav}>
          {chapters.map(([name,id],i) => <a key={id} href={`#${id}`} aria-label={name} title={name}>{String(i+1).padStart(2,"0")}</a>)}
        </nav>
      </div>

      <section className={s.section} id="selected" aria-labelledby="work-title">
        <Chapter id="selected" number="02" label="Selected Work"/>
        <div className={s.heading}>
          <h2 id="work-title">Work in production.</h2>
          <Link className={s.textLink} href="/projects">Full project archive <Arrow outward/></Link>
        </div>
        <div className={s.projectList}>
          {projects.slice(0,3).map((project,index) => <article className={s.project} key={project.slug}>
            <div className={s.projectCopy}>
              <div className={s.projectMeta}>0{index+1} / {project.year}</div>
              <h3>{project.title}</h3>
              <p>{project.tagline}</p>
              <ul className={s.tags} aria-label="Technologies">
                {project.tags.slice(0,4).map(tag => <li key={tag}>{tag}</li>)}
              </ul>
            </div>
            <WorkIllustration index={index}/>
          </article>)}
        </div>
      </section>

      <section className={s.section} id="career" aria-labelledby="career-title">
        <Chapter id="career" number="03" label="Experience"/>
        <div className={s.heading}>
          <h2 id="career-title">Where I’ve built.</h2>
          <Link className={s.textLink} href="/experience">Full experience <Arrow outward/></Link>
        </div>
        <ol className={s.timeline}>
          {experience.map(({company,roles},i) => <li key={company}>
            <span className={s.timelineIndex}>0{i+1}</span>
            <div><h3>{company}</h3><p>{roles[0].title}</p></div>
            <span className={s.period}>{roles[0].start.slice(0,4)} – {roles[0].end?.slice(0,4) ?? "Present"}</span>
          </li>)}
        </ol>
      </section>

      <section className={s.section} id="toolkit" aria-labelledby="toolkit-title">
        <Chapter id="toolkit" number="04" label="Toolkit"/>
        <div className={s.heading}>
          <h2 id="toolkit-title">Tools I reach for.</h2>
          <Link className={s.textLink} href="/about">More about me <Arrow outward/></Link>
        </div>
        <div className={s.toolkit}>
          {skills.map(({group,items}) => <div key={group}><h3>{group}</h3><p>{items.slice(0,4).join(" · ")}</p></div>)}
        </div>
      </section>

      <section className={`${s.section} ${s.contact}`} id="contact" aria-labelledby="contact-title">
        <Chapter id="contact" number="05" label="Contact"/>
        <div className={s.contactBody}>
          <div><h2 id="contact-title">Let’s talk<br/> software.</h2><p>Reach out about .NET, Angular, or building AI into a product that people already use.</p></div>
          <div className={s.contactLinks}>
            <a href={`mailto:${profile.email}`}>Email me <Arrow outward/></a>
            {profile.links.map(({label,href}) => <a key={href} href={href}>{label} <Arrow outward/></a>)}
            <Link href="/writing">Writing <Arrow outward/></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
