import type { Metadata } from "next";
import { siteConfig } from "@/config/meta";

type PageMetadataOptions = {
  title: string;
  description: string;
  path: string;
  Image?: string;
  ImageWidth?: number;
  ImageHeight?: number;
  type?: "website" | "article";
};

export function createPageMetadata({
  title,
  description,
  path,
  Image = siteConfig.Image,
  ImageWidth = siteConfig.ImageWidth,
  ImageHeight = siteConfig.ImageHeight,
  type = "website",
}: PageMetadataOptions): Metadata {
  const url = `${siteConfig.url}${path}`;
  const imageUrl = Image.startsWith("http") ? Image : `${siteConfig.url}${Image}`;
  const imageType = imageUrl.endsWith(".png")
    ? "image/png"
    : imageUrl.endsWith(".webp")
      ? "image/webp"
      : "image/jpeg";

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      type,
      locale: "en_IN",
      images: [
        {
          url: imageUrl,
          width: ImageWidth,
          height: ImageHeight,
          alt: `${siteConfig.name} — ${title}`,
          type: imageType,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: siteConfig.twitterHandle,
      creator: siteConfig.twitterHandle,
      title,
      description,
      images: [imageUrl],
    },
  };
}

export function pageTitle(label: string) {
  return `${label} | ${siteConfig.name}`;
}
