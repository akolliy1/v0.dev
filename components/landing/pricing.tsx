"use client"

import { useState } from "react"
import { Check } from "lucide-react"

type Plan = {
  name: string
  monthly: number | null
  subtext: string
  features: string[]
  cta: string
  highlighted?: boolean
}

const PLANS: Plan[] = [
  {
    name: "Free",
    monthly: 0,
    subtext: "For individuals getting started",
    features: ["50 AI credits/month", "2 tool connections", "Campaign tracking (1 active)", "Community support"],
    cta: "Get started",
  },
  {
    name: "Pro",
    monthly: 49,
    subtext: "For marketing managers and small teams",
    features: [
      "500 credits/month",
      "Unlimited tool connections",
      "Unlimited campaigns",
      "PPTX report generation",
      "Priority support",
    ],
    cta: "Start Pro trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    monthly: null,
    subtext: "For agencies and large marketing teams",
    features: [
      "Unlimited credits",
      "Custom integrations",
      "Dedicated account manager",
      "SLA",
      "Team seats",
      "API access",
    ],
    cta: "Contact sales",
  },
]

const VIOLET = "#7c3aed"
const VIOLET_LIGHT = "#a78bfa"
const AMBER = "#f59e0b"
const CARD = "#13101a"
const BORDER = "#2a2438"
const EMERALD = "#34d399"

export function Pricing() {
  const [annual, setAnnual] = useState(false)

  function priceLabel(plan: Plan) {
    if (plan.monthly === null) return { value: "Custom", suffix: "" }
    if (plan.monthly === 0) return { value: "$0", suffix: "/ month" }
    if (annual) {
      const yearlyPerMonth = Math.round(plan.monthly * 0.8)
      return { value: `$${yearlyPerMonth}`, suffix: "/ month, billed annually" }
    }
    return { value: `$${plan.monthly}`, suffix: "/ month" }
  }

  return (
    <section className="px-6 py-24 md:py-32" style={{ background: "#0d0b12" }} aria-labelledby="pricing-heading">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex flex-col items-center text-center">
          <span
            className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium"
            style={{ color: VIOLET_LIGHT, background: "rgba(124,58,237,0.12)", border: `1px solid ${BORDER}` }}
          >
            Simple pricing
          </span>
          <h2
            id="pricing-heading"
            className="mt-5 text-balance text-3xl font-bold text-white md:text-[36px] md:leading-tight"
          >
            Start free. Scale as you grow.
          </h2>

          {/* Annual toggle */}
          <div
            className="mt-8 inline-flex items-center gap-1 rounded-full p-1"
            style={{ background: CARD, border: `1px solid ${BORDER}` }}
            role="group"
            aria-label="Billing period"
          >
            <button
              type="button"
              onClick={() => setAnnual(false)}
              aria-pressed={!annual}
              className="rounded-full px-4 py-1.5 text-sm font-medium transition-colors"
              style={{
                background: !annual ? VIOLET : "transparent",
                color: !annual ? "#fff" : "#a1a1aa",
              }}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              aria-pressed={annual}
              className="flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium transition-colors"
              style={{
                background: annual ? "rgba(245,158,11,0.15)" : "transparent",
                color: annual ? AMBER : "#a1a1aa",
              }}
            >
              Annual
              <span
                className="rounded-full px-1.5 py-0.5 text-xs font-semibold"
                style={{ background: annual ? AMBER : "rgba(245,158,11,0.15)", color: annual ? "#0d0b12" : AMBER }}
              >
                save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="mt-14 grid items-start gap-6 md:grid-cols-3">
          {PLANS.map((plan) => {
            const { value, suffix } = priceLabel(plan)
            return (
              <div
                key={plan.name}
                className="relative flex flex-col rounded-2xl p-8"
                style={
                  plan.highlighted
                    ? {
                        background: CARD,
                        border: "1px solid transparent",
                        backgroundImage: `linear-gradient(${CARD}, ${CARD}), linear-gradient(135deg, ${VIOLET_LIGHT}, ${VIOLET})`,
                        backgroundOrigin: "border-box",
                        backgroundClip: "padding-box, border-box",
                        boxShadow: "0 20px 50px -12px rgba(124,58,237,0.45)",
                        transform: "translateY(-8px)",
                      }
                    : { background: CARD, border: `1px solid ${BORDER}` }
                }
              >
                {plan.highlighted && (
                  <span
                    className="absolute right-6 top-6 rounded-full px-3 py-1 text-xs font-semibold"
                    style={{ background: AMBER, color: "#0d0b12" }}
                  >
                    Most popular
                  </span>
                )}

                <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
                <p className="mt-1 text-sm text-zinc-400">{plan.subtext}</p>

                <div className="mt-6 flex items-baseline gap-1.5">
                  <span className="text-4xl font-bold text-white">{value}</span>
                  {suffix && <span className="text-sm text-zinc-400">{suffix}</span>}
                </div>

                <ul className="mt-8 flex flex-col gap-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-zinc-300">
                      <span
                        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                        style={{ background: "rgba(52,211,153,0.12)" }}
                      >
                        <Check className="h-3 w-3" style={{ color: EMERALD }} aria-hidden="true" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className="mt-8 w-full rounded-full px-5 py-3 text-sm font-semibold transition-colors"
                  style={
                    plan.highlighted
                      ? { background: VIOLET, color: "#fff" }
                      : { background: "transparent", color: "#fff", border: `1px solid ${BORDER}` }
                  }
                >
                  {plan.cta}
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
