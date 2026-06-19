import type { Theme } from "./theme"
import { Card } from "./card"

interface Phase {
  name: string
  detail: string
}

const phases: Phase[] = [
  { name: "Pre-Hype", detail: "Jul 1 – Jul 14" },
  { name: "Live", detail: "Jul 15 – Aug 12" },
  { name: "Tail", detail: "Aug 13 – Aug 27" },
  { name: "Closed", detail: "Aug 28" },
]

const currentIndex = 1

export function Timeline({ theme }: { theme: Theme }) {
  return (
    <Card theme={theme} style={{ padding: 24 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <h2 style={{ fontSize: 15, fontWeight: 600, color: theme.text, margin: 0 }}>Campaign Lifecycle</h2>
        <span style={{ fontSize: 12, color: theme.textSecondary }}>Phase 2 of 4</span>
      </div>

      {/* progress rail */}
      <div style={{ position: "relative", height: 8, borderRadius: 999, background: theme.track, marginBottom: 28 }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            width: `${((currentIndex + 0.5) / phases.length) * 100}%`,
            borderRadius: 999,
            background: theme.violetFill,
            boxShadow: `0 0 12px ${theme.violetFill}80`,
          }}
        />
        {phases.map((_, i) => {
          const left = `${((i + 0.5) / phases.length) * 100}%`
          const done = i < currentIndex
          const active = i === currentIndex
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                top: "50%",
                left,
                width: active ? 16 : 12,
                height: active ? 16 : 12,
                transform: "translate(-50%, -50%)",
                borderRadius: 999,
                background: done || active ? theme.violetFill : theme.elevated,
                border: `2px solid ${done || active ? theme.violet : theme.border}`,
                boxShadow: active ? `0 0 0 4px ${theme.violetFill}33, 0 0 14px ${theme.violetFill}` : "none",
                transition: "all 160ms ease",
              }}
            />
          )
        })}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: `repeat(${phases.length}, 1fr)`, gap: 8 }}>
        {phases.map((p, i) => {
          const active = i === currentIndex
          const done = i < currentIndex
          return (
            <div key={p.name} style={{ textAlign: "center" }}>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: active ? 700 : 600,
                  color: active ? theme.violet : done ? theme.text : theme.textMuted,
                }}
              >
                {p.name}
              </div>
              <div style={{ fontSize: 11, color: theme.textMuted, marginTop: 4 }}>{p.detail}</div>
              {active && (
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                    marginTop: 8,
                    fontSize: 10,
                    fontWeight: 600,
                    letterSpacing: 0.4,
                    color: theme.violet,
                    background: `${theme.violetFill}1f`,
                    padding: "3px 8px",
                    borderRadius: 999,
                  }}
                >
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: 999,
                      background: theme.violet,
                    }}
                  />
                  CURRENT
                </div>
              )}
            </div>
          )
        })}
      </div>
    </Card>
  )
}
