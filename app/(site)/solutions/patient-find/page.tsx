import { PatientFindPage } from "@/components/site/solution-patient-find"
import { pageMeta } from "@/lib/site-meta"

export const metadata = pageMeta({
  title: "Patient Find | Graffs.io",
  description:
    "Reach the physicians whose patients are still undiagnosed or about to choose a treatment. The field sees a physician, a tier and a next step, never a patient.",
  path: "/solutions/patient-find",
})

export default function Page() {
  return <PatientFindPage />
}
