import { PlatformPage } from "@/components/site/platform-page"
import { pageMeta } from "@/lib/site-meta"

export const metadata = pageMeta({
  title: "Platform | Graffs.io",
  description:
    "How Graffs.io works: it senses what changed in a patient program, explains why from the care-team notes, verifies the answer, and takes it to the person who can act. The product, and where it runs.",
  path: "/platform",
})

export default function Page() {
  return <PlatformPage />
}
