import type { Theme } from "./theme"
import { Card } from "./card"

interface Channel {
  name: string
  initials: string
  synced: string
  ok: boolean
}

const channels: Channel[] = [
  { name: "Meta Ads", initials: "M", synced: "2 min ago", ok: true },
  { name: "Mixpanel", initials: "Mx", synced: "5 min ago", ok: true },
  { name: "Google Analytics", initials: "GA", synced: "1 hr ago", ok: false },
]

export function Channels({ theme }: { theme: Theme }) {
  return (
    <Card theme={theme} style={{ padding: 24 }}>
      <h2 style={{ fontSize: 15, fontWeight: 600, color: theme.text, margin: "0 0 16px" }}>Active Channels</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {channels.map((ch) => (
          <div
            key={ch.name}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "10px 12px",
              borderRadius: 10,
              background: theme.elevated,
              border: `1px solid ${theme.border}`,
            }}
          >
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 9,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 12,
                fontWeight: 700,
                color: theme.violet,
                background: `${theme.violetFill}1f`,
                flexShrink: 0,
              }}
            >
              {ch.initials}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: theme.text }}>{ch.name}</div>
              <div style={{ fontSize: 11, color: theme.textMuted }}>Synced {ch.synced}</div>
            </div>
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: 999,
                background: ch.ok ? theme.emerald : theme.amber,
                boxShadow: `0 0 8px ${ch.ok ? theme.emerald : theme.amber}`,
                flexShrink: 0,
              }}
            />
          </div>
        ))}
      </div>
    </Card>
  )
}
