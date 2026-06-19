import type { Theme } from "@/components/campaign/theme"

export function MiniHealth({ theme, score = 76 }: { theme: Theme; score?: number }) {
  const size = 64
  const stroke = 7
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const offset = c - (score / 100) * c

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 16,
        background: theme.elevated,
        border: `1px solid ${theme.border}`,
        borderRadius: 14,
        boxShadow: theme.cardShadow,
        padding: "14px 18px",
      }}
    >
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
            alignItems: "center",
            justifyContent: "center",
            fontSize: 16,
            fontWeight: 700,
            color: theme.text,
          }}
        >
          {score}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 4, textAlign: "left" }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: theme.emerald }}>{score}/100 health</span>
        <span style={{ fontSize: 12, color: theme.textSecondary }}>3 channels active</span>
        <span style={{ fontSize: 12, color: theme.textSecondary }}>12 days remaining</span>
      </div>
    </div>
  )
}
