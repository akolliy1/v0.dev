import type { Theme } from "@/components/campaign/theme"

function ChannelBadge({ theme, label }: { theme: Theme; label: string }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        height: 24,
        padding: "0 10px",
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 600,
        color: theme.violet,
        background: theme.mode === "dark" ? "rgba(124,58,237,0.14)" : "rgba(124,58,237,0.08)",
        border: `1px solid ${theme.mode === "dark" ? "rgba(124,58,237,0.32)" : "rgba(124,58,237,0.22)"}`,
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </span>
  )
}

export function ContextBar({ theme, channels }: { theme: Theme; channels: string[] }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 16,
        flexWrap: "wrap",
        background: theme.card,
        borderStyle: "solid",
        borderColor: theme.border,
        borderTopWidth: 1,
        borderRightWidth: 1,
        borderBottomWidth: 1,
        borderLeftWidth: 3,
        borderLeftColor: theme.violetFill,
        borderRadius: 14,
        boxShadow: theme.cardShadow,
        padding: "12px 16px",
      }}
    >
      <p style={{ margin: 0, fontSize: 13, color: theme.textSecondary, lineHeight: 1.5 }}>
        <span style={{ color: theme.violet, fontWeight: 600 }}>Campaign context active</span>
        {" — Pepsi Lagos Watch Party Q3 · "}
        <span style={{ color: theme.emerald, fontWeight: 600 }}>LIVE</span>
        {" · Meta Ads, Mixpanel · June 12 → July 30"}
      </p>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {channels.map((c) => (
          <ChannelBadge key={c} theme={theme} label={c} />
        ))}
      </div>
    </div>
  )
}
