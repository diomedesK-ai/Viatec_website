import type { Metadata } from "next"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { TickerSection } from "@/components/ticker-section"
import { ValueProposition } from "@/components/value-proposition"
import { MetricsSection } from "@/components/metrics-section"
import { ServiceAnatomy } from "@/components/service-anatomy"
import { PlatformAnatomy } from "@/components/platform-anatomy"
import { IndustriesSection } from "@/components/industries-section"
import { CapabilitiesSection } from "@/components/capabilities-section"
import { AgentActionsSection } from "@/components/agent-actions-section"
import { Footer } from "@/components/footer"

export const metadata: Metadata = {
  title: "Graffs.io — Agentic Industry Intelligence",
  description: "An industry-native agentic intelligence platform that discovers data, organizes it, understands it — and acts on it.",
  alternates: { canonical: "/industry" },
}

// Graffs.io for Industry 4.0. It was the front page until the healthcare site took that place.
export default function IndustryPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Header />
      <HeroSection />
      <TickerSection />
      <ValueProposition />
      <MetricsSection />
      <ServiceAnatomy />
      <PlatformAnatomy />
      <IndustriesSection />
      <CapabilitiesSection />
      <AgentActionsSection />
      <Footer />
    </main>
  )
}
