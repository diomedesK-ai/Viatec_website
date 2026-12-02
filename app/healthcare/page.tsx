import type { Metadata } from "next"
import { CareSite } from "@/components/care-site"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import "./care.css"

export const metadata: Metadata = {
  title: "Graffs.io | Find the patients you are missing. Keep them on therapy.",
  description:
    "Graffs.io shows a brand which physicians to reach, what is blocking a start and why refills stall. Every finding shows its evidence, patients stay anonymous, and it runs in the cloud, in your environment or disconnected.",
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
