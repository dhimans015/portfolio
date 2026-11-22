import type { Metadata } from "next";
import { writingIntro } from "../../content";
import { pageMeta } from "../seo";
import { PageHeader, PostList } from "../ui";

export const metadata: Metadata = {
  ...pageMeta("/writing", "Writing", writingIntro),
  robots: { index: false, follow: true },
};

export default function Writing() {
  return (
    <>
      <PageHeader eyebrow="Writing" title="Writing" intro={writingIntro} />
      <div className="mt-16">
        <PostList />
      </div>
    </>
  );
}
