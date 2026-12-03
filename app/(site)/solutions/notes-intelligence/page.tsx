import { NotesIntelligencePage } from "@/components/site/solution-notes"
import { pageMeta } from "@/lib/site-meta"

export const metadata = pageMeta({
  title: "Notes Intelligence | Graffs.io",
  description:
    "Graffs.io reads the care-team notes of a patient program with its records: who said it, which source decides and what is still open. Three notes that are easy to read wrong, and one line kept as eleven facts.",
  path: "/solutions/notes-intelligence",
})

export default function Page() {
  return <NotesIntelligencePage />
}
