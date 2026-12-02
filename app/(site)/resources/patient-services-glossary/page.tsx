import { GlossaryPaper } from "@/components/site/paper-glossary"
import { pageMeta } from "@/lib/site-meta"

export const metadata = pageMeta({
  title: "A glossary for patient services data | Graffs.io",
  description:
    "Twenty-six terms a hub, a specialty pharmacy and a payer use, in plain language: prior authorization, step therapy, peer-to-peer review, therapy gap and more.",
  path: "/resources/patient-services-glossary",
  article: true,
})

export default function Page() {
  return <GlossaryPaper />
}
