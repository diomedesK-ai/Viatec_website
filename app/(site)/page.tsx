import { HomePage } from "@/components/site/home-page"
import { pageMeta } from "@/lib/site-meta"

export const metadata = pageMeta({
  title: "Graffs.io | Find the patients you are missing. Keep them on therapy.",
  description:
    "Graffs.io shows your brand which physicians to reach, what is holding up each new start and why refills stall. Every finding shows its evidence, patients stay anonymous, and it runs in the cloud, in your environment or disconnected.",
  path: "/",
})

export default function Page() {
  return <HomePage />
}
