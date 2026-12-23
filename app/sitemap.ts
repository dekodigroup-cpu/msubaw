import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap { return ["", "/msu-black-alumni", "/msu-baw-2022"].map((p) => ({ url: SITE_URL + p })); }
