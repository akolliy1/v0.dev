"use client"

import { useState } from "react"
import { Moon, Sun } from "lucide-react"
import { themes, type Mode } from "./theme"
import { KpiCard, type KpiCardData } from "./kpi-card"
import { EmptyState3D } from "./empty-state-3d"

const kpis: KpiCardData[] = [
  {
    name: "Return on Ad Spend",
    value: "4.2x",
    target: "4.0x",
    progress: 105,
    change: 12.4,
    trend: [2.8, 3.1, 3.0, 3.4, 3.8, 4.0, 4.2],
  },
  {
    name: "Cost per Acquisition",
    value: "₦2.4M",
    target: "₦2.0M",
    progress: 83,
    change: 6.1,
    trend: [1.4, 1.7, 1.9, 2.0, 2.1, 2.3, 2.4],
  },
  {
    name: "Conversion Rate",
    value: "1.8%",
    target: "3.5%",
    progress: 51,
    change: -8.3,
    trend: [3.0, 2.6, 2.4, 2.2, 2.0, 1.9, 1.8],
  },
  {
    name: "Brand Lift",
    value: "—",
    target: "+15pts",
    progress: 0,
    change: 0,
  },
]

export function ComponentShowcase() {
  const [mode, setMode] = useState<Mode>("dark")
  const theme = themes[mode]

  return (
    <div
      style={{
        minHeight: "100vh",
        background: theme.background,
        color: theme.text,
        transition: "background 200ms ease",
      }}
    >
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "32px 24px 64px" }}>
        {/* header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0, color: theme.text }}>Component Library</h1>
            <p style={{ fontSize: 13, color: theme.textSecondary, margin: "4px 0 0" }}>
              KPI cards and empty states for Campaign Intelligence.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setMode(mode === "dark" ? "light" : "dark")}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 7,
              fontSize: 13,
              fontWeight: 600,
              color: theme.text,
              background: theme.card,
              border: `1px solid ${theme.border}`,
              borderRadius: 999,
              padding: "8px 14px",
              cursor: "pointer",
            }}
          >
            {mode === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            {mode === "dark" ? "Light" : "Dark"} mode
          </button>
        </div>

        {/* KPI cards */}
        <section style={{ marginTop: 36 }}>
          <h2 style={{ fontSize: 13, fontWeight: 600, letterSpacing: 0.3, color: theme.violet, margin: "0 0 14px" }}>
            KPI CARDS — ON-TRACK · AT-RISK · BEHIND · NO-DATA
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
              gap: 16,
            }}
          >
            {kpis.map((k) => (
              <KpiCard key={k.name} theme={theme} data={k} />
            ))}
          </div>
        </section>

        {/* Empty state */}
        <section style={{ marginTop: 44 }}>
          <h2 style={{ fontSize: 13, fontWeight: 600, letterSpacing: 0.3, color: theme.violet, margin: "0 0 14px" }}>
            EMPTY STATE
          </h2>
          <EmptyState3D theme={theme} />
        </section>
      </div>
    </div>
  )
}
