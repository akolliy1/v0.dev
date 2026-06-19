const C = {
  background: "#0d0b12",
  card: "#13101a",
  elevated: "#1a1625",
  border: "#2a2438",
  text: "#f4f2f8",
  textSecondary: "#a39db3",
  textMuted: "#6f6880",
  violet: "#a78bfa",
  violetFill: "#7c3aed",
  amber: "#f59e0b",
  emerald: "#34d399",
  track: "#231d31",
}

function HealthRing({ score }: { score: number }) {
  const size = 84
  const stroke = 8
  const r = (size - stroke) / 2
  const circ = 2 * Math.PI * r
  const offset = circ - (score / 100) * circ
  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={C.track} strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={C.emerald}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-lg font-bold leading-none" style={{ color: C.text }}>
          {score}
        </span>
        <span className="text-[9px] leading-none" style={{ color: C.textMuted }}>
          /100
        </span>
      </div>
    </div>
  )
}

function KpiChip({ label, value, accent }: { label: string; value: string; accent: string }) {
  return (
    <div
      className="flex flex-col gap-1 rounded-[10px] px-2.5 py-2"
      style={{ background: C.elevated, border: `1px solid ${C.border}` }}
    >
      <span className="text-[9px] font-medium uppercase tracking-wide" style={{ color: C.textMuted }}>
        {label}
      </span>
      <span className="text-sm font-bold leading-none" style={{ color: accent }}>
        {value}
      </span>
    </div>
  )
}

export function DashboardMockup() {
  return (
    <div
      className="w-full max-w-[400px] rounded-[14px] p-5"
      style={{
        background: C.card,
        border: `1px solid ${C.border}`,
        boxShadow: `0 0 0 1px rgba(124,58,237,0.15), 0 24px 60px -20px rgba(124,58,237,0.45), 0 8px 24px rgba(0,0,0,0.6)`,
      }}
    >
      {/* header row */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-[13px] font-semibold" style={{ color: C.text }}>
            Pepsi Lagos Watch Party
          </span>
          <span className="text-[10px]" style={{ color: C.textMuted }}>
            Q3 Campaign
          </span>
        </div>
        <span
          className="flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-semibold"
          style={{ background: "rgba(52,211,153,0.12)", color: C.emerald }}
        >
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: C.emerald }} />
          LIVE
        </span>
      </div>

      {/* health + kpis */}
      <div className="mt-4 flex items-center gap-4">
        <HealthRing score={76} />
        <div className="grid flex-1 grid-cols-1 gap-2">
          <KpiChip label="ROAS" value="4.2x" accent={C.emerald} />
          <div className="grid grid-cols-2 gap-2">
            <KpiChip label="Reach" value="1.2M" accent={C.violet} />
            <KpiChip label="Spend" value="68%" accent={C.amber} />
          </div>
        </div>
      </div>

      {/* chat bubble */}
      <div
        className="mt-4 flex items-start gap-2 rounded-[12px] p-3"
        style={{ background: C.elevated, border: `1px solid ${C.border}` }}
      >
        <div
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold"
          style={{ background: C.violetFill, color: "#fff" }}
        >
          N
        </div>
        <p className="text-[11px] leading-relaxed" style={{ color: C.textSecondary }}>
          Campaign ROAS is{" "}
          <span style={{ color: C.text, fontWeight: 600 }}>4.2x</span>, 5% above target{" "}
          <span style={{ color: C.emerald }}>✓</span>
        </p>
      </div>
    </div>
  )
}
