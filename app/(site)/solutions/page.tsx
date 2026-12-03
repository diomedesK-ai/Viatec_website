import { SolutionsPage } from "@/components/site/solutions-page"
import { pageMeta } from "@/lib/site-meta"

export const metadata = pageMeta({
  title: "Solutions | Graffs.io",
  description:
    "Three solutions along the patient journey: Patient Find, Market Access Intelligence and Adherence Intelligence, and twelve scenarios teams use them for.",
  path: "/solutions",
})

export default function Page() {
  return <SolutionsPage />
}
