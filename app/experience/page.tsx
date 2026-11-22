import type { Metadata } from "next";
import { experienceSummary } from "../../content";
import { pageMeta } from "../seo";
import { ExperienceDetails, PageHeader } from "../ui";

export const metadata: Metadata = pageMeta("/experience", "Experience", experienceSummary);

export default function Experience() {
  return (
    <>
      <PageHeader eyebrow="Experience" title="Work history" intro={experienceSummary} />
      <div className="mt-16">
        <ExperienceDetails />
      </div>
    </>
  );
}
