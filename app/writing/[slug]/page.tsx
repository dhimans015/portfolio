import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { posts } from "../../../content";
import { pageMeta } from "../../seo";
import { formatDate, MoreLink, PageHeader } from "../../ui";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  return post
    ? { ...pageMeta(`/writing/${post.slug}`, post.title, post.summary), robots: { index: false, follow: true } }
    : {};
}

export default async function Post({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  return (
    <article>
      <PageHeader eyebrow={formatDate(post.date)} title={post.title} intro={post.summary}>
        <ul className="flex flex-wrap gap-1.5">
          {post.tags.map((t) => (
            <li key={t} className="rounded-chip bg-sunken px-2.5 py-1 text-[13px]">
              {t}
            </li>
          ))}
        </ul>
      </PageHeader>
      <div className="mt-14 max-w-2xl space-y-5 border-t border-line pt-10 text-lg leading-relaxed">
        {post.body.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      <div className="mt-14">
        <MoreLink href="/writing" label="All writing" />
      </div>
    </article>
  );
}
