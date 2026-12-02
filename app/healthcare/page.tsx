import type { Metadata } from "next"
import { CareSite } from "@/components/care-site"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import "./care.css"

const title = "Graffs.io | Find the patients you are missing. Keep them on therapy."
const description =
  "Graffs.io shows a brand which physicians to reach, what is blocking a start and why refills stall. Every finding shows its evidence, patients stay anonymous, and it runs in the cloud, in your environment or disconnected."

// The picture for shared links is app/healthcare/opengraph-image.jpg; Next adds it to the page by itself.
export const metadata: Metadata = {
  metadataBase: new URL("https://www.graffs.io"),
  title,
  description,
  alternates: { canonical: "/healthcare" },
  openGraph: { type: "website", siteName: "Graffs.io", url: "/healthcare", title, description },
  twitter: { card: "summary_large_image", title, description },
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
