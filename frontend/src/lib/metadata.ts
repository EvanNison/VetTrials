import type { Metadata } from "next";
import { absoluteUrl, SITE_NAME } from "@/lib/site";

export const socialImage = { url: "/social-card", width: 1200, height: 630, alt: "VetTrials" };

export function publicMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      url: absoluteUrl(path),
      title,
      description,
      images: [socialImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [socialImage] },
  };
}
