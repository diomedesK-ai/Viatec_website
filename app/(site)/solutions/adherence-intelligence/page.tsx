import { AdherencePage } from "@/components/site/solution-adherence"
import { pageMeta } from "@/lib/site-meta"

export const metadata = pageMeta({
  title: "Adherence Intelligence | Graffs.io",
  description:
    "Tell a stalled refill from a patient who quit, and see the reason behind each gap, read from the care-team notes.",
  path: "/solutions/adherence-intelligence",
})

export default function Page() {
  return <AdherencePage />
}
