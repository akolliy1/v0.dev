import type { Theme } from "./theme"
import { Card } from "./card"
import { Sparkline } from "./sparkline"

interface Kpi {
  name: string
  target: string
  current: number
  goal: number
  unit: string
  accent: "violet" | "amber" | "emerald"
  trend: number[]
}

const kpis: Kpi[] = [
  {
    name: "Reach",
    target: "5.0M",
    current: 3_820_000,
    goal: 5_000_000,
    unit: "impressions",
    accent: "violet",
    trend: [12, 18, 16, 24, 30, 28, 38, 44],
  },
  {
    name: "Engagement Rate",
    target: "8.5%",
    current: 6.4,
    goal: 8.5,
    unit: "avg interactions",
    accent: "amber",
    trend: [4, 5, 4.5, 6, 5.5, 6.2, 6, 6.4],
  },
  {
    name: "Sign-ups",
    target: "20K",
    current: 17_400,
    goal: 20_000,
    unit: "watch party RSVPs",
    accent: "emerald",
    trend: [2, 4, 7, 9, 11, 13, 15, 17],
  },
]

export function KpiCards({ theme }: { theme: Theme }) {
  const accentColor = (a: Kpi["accent"]) =>
    a === "violet" ? theme.violet : a === "amber" ? theme.amber : theme.emerald
  const accentFill = (a: Kpi["accent"]) =>
    a === "violet" ? theme.violetFill : a === "amber" ? theme.amber : theme.emerald

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
      {kpis.map((k) => {
        const pct = Math.min(100, Math.round((k.current / k.goal) * 100))
        const color = accentColor(k.accent)
        return (
          <Card key={k.name} theme={theme} style={{ padding: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
              <div>
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    letterSpacing: 0.3,
                    textTransform: "uppercase",
                    color: theme.textSecondary,
                  }}
                >
                  {k.name}
                </div>
                <div style={{ fontSize: 28, fontWeight: 700, color: theme.text, marginTop: 6, lineHeight: 1.1 }}>
                  {k.target}
                </div>
              </div>
              <Sparkline data={k.trend} color={color} />
            </div>

            <div style={{ marginTop: 16 }}>
              <div style={{ height: 6, borderRadius: 999, background: theme.track, overflow: "hidden" }}>
                <div
                  style={{
                    width: `${pct}%`,
                    height: "100%",
                    borderRadius: 999,
                    background: accentFill(k.accent),
                  }}
                />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
                <span style={{ fontSize: 12, fontWeight: 600, color }}>{pct}% to target</span>
                <span style={{ fontSize: 11, color: theme.textMuted }}>{k.unit}</span>
              </div>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
