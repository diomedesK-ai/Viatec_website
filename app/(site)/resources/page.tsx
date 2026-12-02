import { ResourcesPage } from "@/components/site/resources-page"
import { pageMeta } from "@/lib/site-meta"

export const metadata = pageMeta({
  title: "Resources | Graffs.io",
  description:
    "Short papers for brand, patient services and market access teams, with figures to work through: patient finding without patient targeting, reading care-team notes, a case study and a glossary.",
  path: "/resources",
})

export default function Page() {
  return <ResourcesPage />
}
