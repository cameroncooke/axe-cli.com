import type { Metadata } from "next"

export function siteMetadata(route: string, title: string, description: string): Metadata {
  const url = new URL(route, "https://www.axe-cli.com")
  const images = [{ url: "/banner.png", width: 1536, height: 1024, alt: "AXe" }]
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", title, description, url, images },
    twitter: { card: "summary_large_image", title, description, images },
  }
}
