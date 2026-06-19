"use client"

import { useState } from "react"
import { Megaphone, Plus, Sun, Moon } from "lucide-react"
import { themes, type Mode } from "@/components/campaign/theme"
import { Section } from "./section"
import { EmptyState3D } from "@/components/campaign/empty-state-3d"
import type { CampaignItem } from "./campaign-card"

const liveCampaigns: CampaignItem[] = [
  {
    name: "Pepsi Lagos Watch Party Q3",
    objective: "Drive in-store footfall & social buzz",
    dateRange: "Jul 15 – Aug 27",
    channels: 3,
    kpis: [
      { label: "ROAS", value: "4.2x" },
      { label: "CPM", value: "₦850" },
    ],
    created: "Jul 2, 2026",
  },
  {
    name: "Maggi Cook-Off Challenge",
    objective: "UGC recipe submissions nationwide",
    dateRange: "Aug 1 – Sep 10",
    channels: 4,
    kpis: [
      { label: "ROAS", value: "3.6x" },
      { label: "CPM", value: "₦620" },
    ],
    created: "Jul 20, 2026",
  },
]

const upcomingCampaigns: CampaignItem[] = [
  {
    name: "Indomie Back-to-School",
    objective: "Awareness for value multipack SKU",
    dateRange: "Sep 5 – Oct 1",
    channels: 3,
    kpis: [
      { label: "Target CPM", value: "₦700" },
      { label: "Reach", value: "2.4M" },
    ],
    created: "Aug 12, 2026",
  },
  {
    name: "Coca-Cola Festive Push",
    objective: "Holiday share-a-coke activation",
    dateRange: "Nov 20 – Dec 31",
    channels: 5,
    kpis: [
      { label: "Target ROAS", value: "5.0x" },
      { label: "Budget", value: "₦48M" },
    ],
    created: "Aug 18, 2026",
  },
]

const pastCampaigns: CampaignItem[] = [
  {
    name: "Pepsi Easter Splash",
    objective: "Limited-edition can launch",
    dateRange: "Mar 10 – Apr 5",
    channels: 3,
    kpis: [
      { label: "ROAS", value: "4.8x" },
      { label: "CPM", value: "₦780" },
    ],
    created: "Feb 24, 2026",
  },
  {
    name: "Gala Sausage Roll Sprint",
    objective: "Commuter daypart awareness",
    dateRange: "Jan 8 – Feb 2",
    channels: 2,
    kpis: [
      { label: "ROAS", value: "3.1x" },
      { label: "CPM", value: "₦540" },
    ],
    created: "Dec 28, 2025",
  },
]

export function CampaignList() {
  const [mode, setMode] = useState<Mode>("dark")
  const [showEmpty, setShowEmpty] = useState(false)
  const theme = themes[mode]

  return (
    <div style={{ minHeight: "100vh", background: theme.background, transition: "background 200ms ease" }}>
      <div style={{ maxWidth: 1080, margin: "0 auto", padding: "40px 24px 80px" }}>
        {/* Header */}
        <header
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: 16,
            marginBottom: 36,
            flexWrap: "wrap",
          }}
        >
          <div style={{ display: "flex", gap: 14 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: `${theme.violetFill}1f`,
                color: theme.violet,
                flexShrink: 0,
              }}
            >
              <Megaphone size={22} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <h1 style={{ fontSize: 26, fontWeight: 700, color: theme.text, margin: 0, letterSpacing: -0.4 }}>
                Campaign Intelligence
              </h1>
              <p style={{ fontSize: 14, color: theme.textSecondary, margin: 0 }}>Monitor campaigns end-to-end</p>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button
              type="button"
              onClick={() => setShowEmpty((v) => !v)}
              style={{
                fontSize: 12.5,
                fontWeight: 600,
                color: theme.textSecondary,
                background: theme.card,
                border: `1px solid ${theme.border}`,
                cursor: "pointer",
                padding: "9px 14px",
                borderRadius: 10,
              }}
            >
              {showEmpty ? "Show campaigns" : "Empty state"}
            </button>
            <button
              type="button"
              onClick={() => setMode(mode === "dark" ? "light" : "dark")}
              aria-label="Toggle color mode"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: 38,
                height: 38,
                borderRadius: 10,
                cursor: "pointer",
                color: theme.textSecondary,
                background: theme.card,
                border: `1px solid ${theme.border}`,
              }}
            >
              {mode === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              type="button"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                fontSize: 13,
                fontWeight: 600,
                color: "#ffffff",
                background: theme.violetFill,
                border: "none",
                cursor: "pointer",
                padding: "9px 16px",
                borderRadius: 999,
              }}
            >
              <Plus size={15} />
              New Campaign
            </button>
          </div>
        </header>

        {showEmpty ? (
          <EmptyState3D theme={theme} onCreate={() => setShowEmpty(false)} />
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
            <Section
              theme={theme}
              title="Live"
              accent={theme.emerald}
              count={liveCampaigns.length}
              pulse
              campaigns={liveCampaigns}
            />
            <Section
              theme={theme}
              title="Upcoming"
              accent={mode === "dark" ? "#60a5fa" : "#2563eb"}
              count={upcomingCampaigns.length}
              campaigns={upcomingCampaigns}
            />
            <Section
              theme={theme}
              title="Past"
              accent={theme.textMuted}
              count={pastCampaigns.length}
              campaigns={pastCampaigns}
            />
          </div>
        )}
      </div>
    </div>
  )
}
