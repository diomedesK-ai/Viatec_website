import { ModelPage } from "@/components/site/model-page"
import { pageMeta } from "@/lib/site-meta"

export const metadata = pageMeta({
  title: "RLVK-1, our own pharma model | Graffs.io",
  description:
    "RLVK-1 is the Graffs.io pharma model: fine-tuned for commercial biopharma and rewarded only for claims the evidence supports. How it is trained, what it knows and how it reads a care-team note.",
  path: "/model",
})

export default function Page() {
  return <ModelPage />
}
