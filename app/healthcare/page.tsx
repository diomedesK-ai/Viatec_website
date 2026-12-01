import type { Metadata } from "next"
import { CareSite } from "@/components/care-site"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import "./care.css"

export const metadata: Metadata = {
  title: "Graffs.io | The feed shows a refill gap. The notes say why.",
  description:
    "A refill gap looks the same in a feed whether the patient quit or the refill stalled. Graffs.io reads the care-team notes behind it onto one patient timeline, so a team can see which it was.",
}

export default function HealthcarePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Header />
      <CareSite />
      <Footer />
    </main>
  )
}
