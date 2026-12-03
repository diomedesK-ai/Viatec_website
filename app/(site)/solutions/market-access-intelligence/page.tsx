import { MarketAccessPage } from "@/components/site/solution-market-access"
import { pageMeta } from "@/lib/site-meta"

export const metadata = pageMeta({
  title: "Market Access Intelligence | Graffs.io",
  description:
    "See where new starts are held up between the referral and the first shipment, payer by payer and step by step, with the notes behind each decision.",
  path: "/solutions/market-access-intelligence",
})

export default function Page() {
  return <MarketAccessPage />
}
