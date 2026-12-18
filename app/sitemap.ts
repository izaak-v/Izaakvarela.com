import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/indexed-universal-life",
    "/credentials",
    "/schedule",
    "/contact",
    "/privacy",
    "/terms",
  ].map((path) => ({
    url: `${profile.website}${path}`,
    changeFrequency: "monthly",
    priority:
      path === "" ? 1 : path === "/credentials" || path === "/indexed-universal-life" ? 0.8 : 0.5,
  }));
}
