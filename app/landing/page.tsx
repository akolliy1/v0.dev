import { Hero } from "@/components/landing/hero"
import { Features } from "@/components/landing/features"
import { Pricing } from "@/components/landing/pricing"

export default function LandingPage() {
  return (
    <main className="min-h-screen" style={{ background: "#0d0b12" }}>
      <Hero />
      <Features />
      <Pricing />
    </main>
  )
}
