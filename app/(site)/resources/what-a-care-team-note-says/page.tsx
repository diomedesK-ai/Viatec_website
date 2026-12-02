import { CareTeamNotesPaper } from "@/components/site/paper-care-team-notes"
import { pageMeta } from "@/lib/site-meta"

export const metadata = pageMeta({
  title: "What a care-team note really says | Graffs.io",
  description:
    "Three care-team notes that are easy to read wrong, and what each mistake costs a patient: a gap that reads as quitting, a reason the letter corrects, and one line with eleven facts.",
  path: "/resources/what-a-care-team-note-says",
  article: true,
})

export default function Page() {
  return <CareTeamNotesPaper />
}
