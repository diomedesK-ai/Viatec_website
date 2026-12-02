import { StalledRefillsPaper } from "@/components/site/paper-stalled-refills"
import { pageMeta } from "@/lib/site-meta"

export const metadata = pageMeta({
  title: "The refill that looked like a patient quitting | Graffs.io",
  description:
    "How one US rare-disease program found more than $20M in three-year savings in a month: patients were not quitting therapy, their refills were stalling.",
  path: "/resources/the-refill-that-looked-like-quitting",
  article: true,
})

export default function Page() {
  return <StalledRefillsPaper />
}
