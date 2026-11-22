import type { Metadata } from "next";
import { profile } from "../content";

const image = { url: "/opengraph-image", width: 1200, height: 630, alt: `${profile.name} — ${profile.seoTitle}` };

export function pageMeta(path: string, title?: string, description: string = profile.intro): Metadata {
  const full = title ? `${title} — ${profile.name}` : `${profile.name} — ${profile.seoTitle}`;
  return {
    title: title ?? { absolute: full },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: profile.name, url: path, title: full, description, images: [image] },
    twitter: { card: "summary_large_image", title: full, description, images: [image.url] },
  };
}
