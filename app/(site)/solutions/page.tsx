import { SolutionsPage } from "@/components/site/solutions-page"
import { pageMeta } from "@/lib/site-meta"

export const metadata = pageMeta({
  title: "Solutions | Graffs.io",
  description:
    "Four solutions for the patient journey: Patient Find, Market Access Intelligence, Adherence Intelligence and Notes Intelligence, and sixteen scenarios teams use them for.",
  path: "/solutions",
})

export default function Page() {
  return <SolutionsPage />
}
