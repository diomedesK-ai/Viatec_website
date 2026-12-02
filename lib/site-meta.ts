import type { Metadata } from "next"

// The picture shown when a link to the site is shared. It is the same for every page.
const PREVIEW = {
  url: "/graffs-io-preview.jpg",
  width: 1200,
  height: 630,
  alt: "Graffs.io: find the patients you are missing, keep them on therapy. Four stages along the patient journey: find, reach, start and stay.",
}

// The title, description and link-preview details of one page of the site.
export function pageMeta(page: { title: string; description: string; path: string; article?: boolean }): Metadata {
  const { title, description, path } = page
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: page.article ? "article" : "website", siteName: "Graffs.io", url: path, title, description, images: [PREVIEW] },
    twitter: { card: "summary_large_image", title, description, images: [PREVIEW] },
  }
}
