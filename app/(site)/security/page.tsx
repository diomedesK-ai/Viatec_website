import { SecurityPage } from "@/components/site/security-page"
import { pageMeta } from "@/lib/site-meta"

export const metadata = pageMeta({
  title: "Security | Graffs.io",
  description:
    "Where Graffs.io runs, what it sees and who approves: cloud, in a box, disconnected, confidential compute or a trusted research environment, the rules for regulated work and the cloud underneath.",
  path: "/security",
})

export default function Page() {
  return <SecurityPage />
}
