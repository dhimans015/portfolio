import type { Metadata } from "next";
import { workIntro } from "../../content";
import { pageMeta } from "../seo";
import { PageHeader, ProjectDetails } from "../ui";

export const metadata: Metadata = pageMeta("/projects", "Work", workIntro);

export default function Work() {
  return (
    <>
      <PageHeader eyebrow="Work" title="Selected work" intro={workIntro} />
      <div className="mt-16">
        <ProjectDetails />
      </div>
    </>
  );
}
