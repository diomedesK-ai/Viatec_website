import { AboutPage } from "@/components/site/about-page"
import { pageMeta } from "@/lib/site-meta"

export const metadata = pageMeta({
  title: "About | Graffs.io",
  description:
    "Graffs.io builds the intelligence layer for commercial biopharma: find the patients you are missing and keep them on therapy, with the evidence behind every finding.",
  path: "/about",
})

export default function Page() {
  return <AboutPage />
}
