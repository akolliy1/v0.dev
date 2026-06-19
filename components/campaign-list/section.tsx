"use client"

import type { ReactNode } from "react"
import type { Theme } from "@/components/campaign/theme"
import { CampaignCard, type CampaignItem } from "./campaign-card"

interface SectionProps {
  theme: Theme
  title: string
  accent: string
  count: number
  pulse?: boolean
  campaigns: CampaignItem[]
  children?: ReactNode
}

export function Section({ theme, title, accent, count, pulse, campaigns }: SectionProps) {
  return (
    <section style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        {pulse ? (
          <span
            className="campaign-pulse"
            style={{ width: 8, height: 8, borderRadius: 999, background: accent }}
            aria-hidden
          />
        ) : (
          <span style={{ width: 8, height: 8, borderRadius: 999, background: accent }} aria-hidden />
        )}
        <h2 style={{ fontSize: 13, fontWeight: 700, letterSpacing: 0.6, color: accent, margin: 0, textTransform: "uppercase" }}>
          {title}
        </h2>
        <span
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: theme.textSecondary,
            background: theme.elevated,
            border: `1px solid ${theme.border}`,
            borderRadius: 999,
            padding: "1px 8px",
          }}
        >
          {count}
        </span>
      </div>

      <div
        className="campaign-list-grid"
        style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 16 }}
      >
        {campaigns.map((c) => (
          <CampaignCard key={c.name} theme={theme} campaign={c} accent={accent} />
        ))}
      </div>
    </section>
  )
}
