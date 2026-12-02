import { PatientFindingPaper } from "@/components/site/paper-patient-finding"
import { pageMeta } from "@/lib/site-meta"

export const metadata = pageMeta({
  title: "Patient finding without patient targeting | Graffs.io",
  description:
    "How a rare-disease brand can reach the physicians of undiagnosed patients and still keep every patient anonymous: two layers that are never joined.",
  path: "/resources/patient-finding-without-patient-targeting",
  article: true,
})

export default function Page() {
  return <PatientFindingPaper />
}
