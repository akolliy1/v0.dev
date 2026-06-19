"use client"

import {
  Megaphone,
  Sparkles,
  Activity,
  Plug,
  FileText,
  Target,
  type LucideIcon,
} from "lucide-react"

const COLORS = {
  bg: "#0d0b12",
  card: "#13101a",
  border: "#2a2438",
  violet: "#7c3aed",
  violetLabel: "#a78bfa",
  amber: "#f59e0b",
  emerald: "#10b981",
  blue: "#3b82f6",
}

type Feature = {
  title: string
  icon: LucideIcon
  accent: string
  description: string
}

const FEATURES: Feature[] = [
  {
    title: "Campaign Intelligence",
    icon: Megaphone,
    accent: COLORS.amber,
    description:
      "Monitor every campaign phase from pre-hype to tail. KPI alerts. Health scores.",
  },
  {
    title: "AI Chat",
    icon: Sparkles,
    accent: COLORS.violetLabel,
    description:
      "Chat with your live marketing data. Ask anything. Get reports, not data dumps.",
  },
  {
    title: "Monitor & Alerts",
    icon: Activity,
    accent: COLORS.emerald,
    description:
      "Business health score. Revenue signals. Know before your team does.",
  },
  {
    title: "Connected Tools",
    icon: Plug,
    accent: COLORS.blue,
    description:
      "OAuth integrations with Meta Ads, GA4, Mixpanel, Zendesk. More coming.",
  },
  {
    title: "PPTX Reports",
    icon: FileText,
    accent: COLORS.amber,
    description: "AI-generated slide decks. Client-ready. One click.",
  },
  {
    title: "Idea Validator",
    icon: Target,
    accent: COLORS.violetLabel,
    description:
      "TAM/SAM/SOM analysis. Regulatory risk. Financial model. All from a prompt.",
  },
]

function FeatureCard({ feature }: { feature: Feature }) {
  const Icon = feature.icon
  return (
    <div
      className="group relative flex flex-col gap-4 rounded-2xl border p-6 transition-all duration-300"
      style={{
        backgroundColor: COLORS.card,
        borderColor: COLORS.border,
        borderRadius: 16,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = COLORS.violet
        e.currentTarget.style.boxShadow = `0 0 0 1px ${COLORS.violet}, 0 12px 32px -12px ${COLORS.violet}80`
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = COLORS.border
        e.currentTarget.style.boxShadow = "none"
      }}
    >
      <div
        className="flex h-10 w-10 items-center justify-center rounded-xl"
        style={{
          backgroundColor: `${feature.accent}1f`,
          color: feature.accent,
        }}
      >
        <Icon size={20} strokeWidth={2} aria-hidden="true" />
      </div>
      <h3 className="text-lg font-semibold text-white text-pretty">
        {feature.title}
      </h3>
      <p className="text-sm leading-relaxed text-zinc-400 text-pretty">
        {feature.description}
      </p>
    </div>
  )
}

export function Features() {
  return (
    <section
      className="w-full px-6 py-20 md:py-28"
      style={{ backgroundColor: COLORS.bg }}
      aria-labelledby="features-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center gap-4 text-center">
          <span
            className="inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium"
            style={{
              borderColor: `${COLORS.violet}66`,
              backgroundColor: `${COLORS.violet}1a`,
              color: COLORS.violetLabel,
            }}
          >
            Everything in one place
          </span>
          <h2
            id="features-heading"
            className="text-3xl font-bold text-white text-balance md:text-4xl"
          >
            Your marketing stack. Finally connected.
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-zinc-400 text-pretty">
            Connect Meta Ads, Google Analytics, Mixpanel, and more. Nutmek reads,
            reasons, and reports.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.title} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  )
}
