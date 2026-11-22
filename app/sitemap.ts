import type { MetadataRoute } from "next";
import { siteUrl } from "../content";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/experience", "/projects", "/resume"].map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
