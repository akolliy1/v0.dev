import type { Theme } from "./theme"
import { Card } from "./card"

export function HealthDonut({ theme, score = 76 }: { theme: Theme; score?: number }) {
  const size = 168
  const stroke = 14
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const offset = c - (score / 100) * c

  return (
    <Card theme={theme} style={{ padding: 24 }}>
      <h2 style={{ fontSize: 15, fontWeight: 600, color: theme.text, margin: "0 0 4px" }}>Campaign Health</h2>
      <p style={{ fontSize: 12, color: theme.textSecondary, margin: "0 0 16px" }}>
        Composite of pacing, spend & engagement
      </p>

      <div style={{ display: "flex", justifyContent: "center" }}>
        <div style={{ position: "relative", width: size, height: size }}>
          <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }} aria-hidden="true">
            <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={theme.track} strokeWidth={stroke} />
            <circle
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={theme.emerald}
              strokeWidth={stroke}
              strokeLinecap="round"
              strokeDasharray={c}
              strokeDashoffset={offset}
            />
          </svg>
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ fontSize: 38, fontWeight: 700, color: theme.text, lineHeight: 1 }}>{score}</span>
            <span style={{ fontSize: 12, color: theme.textMuted, marginTop: 2 }}>of 100</span>
          </div>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 6,
          marginTop: 16,
          fontSize: 12,
          fontWeight: 600,
          color: theme.emerald,
        }}
      >
        <span style={{ width: 7, height: 7, borderRadius: 999, background: theme.emerald }} />
        Healthy — tracking above pace
      </div>
    </Card>
  )
}
