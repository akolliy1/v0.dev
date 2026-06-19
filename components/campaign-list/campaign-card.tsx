"use client"

import { useState } from "react"
import { Calendar, Zap } from "lucide-react"
import type { Theme } from "@/components/campaign/theme"

export interface CampaignItem {
  name: string
  objective: string
  dateRange: string
  channels: number
  kpis: { label: string; value: string }[]
  created: string
}

interface CampaignCardProps {
  theme: Theme
  campaign: CampaignItem
  accent: string
}

export function CampaignCard({ theme, campaign, accent }: CampaignCardProps) {
  const [hover, setHover] = useState(false)

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: "relative",
        display: "flex",
        background: theme.card,
        border: `1px solid ${hover ? theme.borderHover : theme.border}`,
        borderRadius: 14,
        overflow: "hidden",
        boxShadow: hover ? theme.cardShadowHover : theme.cardShadow,
        transition: "border-color 160ms ease, box-shadow 160ms ease",
      }}
    >
      {/* Status band */}
      <span style={{ width: 3, alignSelf: "stretch", background: accent, flexShrink: 0 }} aria-hidden />

      <div style={{ display: "flex", flexDirection: "column", gap: 14, padding: 18, flex: 1, minWidth: 0 }}>
        {/* Name + objective */}
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: theme.text, margin: 0, letterSpacing: -0.2 }}>
            {campaign.name}
          </h3>
          <p style={{ fontSize: 13, color: theme.textSecondary, margin: 0 }}>{campaign.objective}</p>
        </div>

        {/* Meta row */}
        <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12.5, color: theme.textSecondary }}>
            <Calendar size={14} />
            {campaign.dateRange}
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12.5, color: theme.textSecondary }}>
            <Zap size={14} />
            {campaign.channels} channels
          </span>
        </div>

        {/* KPI chips */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {campaign.kpis.map((kpi) => (
            <span
              key={kpi.label}
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: theme.violet,
                background: `${theme.violetFill}14`,
                border: `1px solid ${theme.border}`,
                padding: "4px 10px",
                borderRadius: 8,
              }}
            >
              {kpi.label}: {kpi.value}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            paddingTop: 12,
            borderTop: `1px solid ${theme.border}`,
          }}
        >
          <span style={{ fontSize: 12, color: theme.textMuted }}>Created {campaign.created}</span>
          <button
            type="button"
            style={{
              fontSize: 12.5,
              fontWeight: 600,
              color: "#ffffff",
              background: theme.violetFill,
              border: "none",
              cursor: "pointer",
              padding: "6px 14px",
              borderRadius: 8,
              opacity: hover ? 1 : 0,
              transform: hover ? "translateX(0)" : "translateX(4px)",
              transition: "opacity 160ms ease, transform 160ms ease",
              pointerEvents: hover ? "auto" : "none",
            }}
          >
            Open
          </button>
        </div>
      </div>
    </div>
  )
}
