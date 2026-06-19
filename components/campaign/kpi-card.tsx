"use client"

import { useState } from "react"
import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react"
import type { Theme } from "./theme"
import { Sparkline } from "./sparkline"

export type KpiStatus = "on-track" | "at-risk" | "behind" | "no-data"

export interface KpiCardData {
  /** Metric name, e.g. "Return on Ad Spend" */
  name: string
  /** Formatted current value, e.g. "4.2x" or "₦2.4M" */
  value: string
  /** Formatted target value, e.g. "4.0x" */
  target: string
  /** Ratio of current/target as a percentage (0-130+). Drives the progress bar. */
  progress: number
  /** Percentage change vs. previous period. Positive = up, negative = down. */
  change: number
  /** 7-point sparkline series. Omit / empty for the no-data variant. */
  trend?: number[]
  /** Explicit status accent. If omitted it is derived from progress. */
  status?: KpiStatus
}

function deriveStatus(progress: number, hasData: boolean): KpiStatus {
  if (!hasData) return "no-data"
  if (progress >= 100) return "on-track"
  if (progress >= 70) return "at-risk"
  return "behind"
}

export function KpiCard({ theme, data }: { theme: Theme; data: KpiCardData }) {
  const [hover, setHover] = useState(false)

  const hasData = Array.isArray(data.trend) && data.trend.length > 1
  const status = data.status ?? deriveStatus(data.progress, hasData)

  const statusColor: Record<KpiStatus, string> = {
    "on-track": theme.emerald,
    "at-risk": theme.amber,
    behind: theme.red,
    "no-data": theme.textMuted,
  }

  const statusLabel: Record<KpiStatus, string> = {
    "on-track": "On track",
    "at-risk": "At risk",
    behind: "Behind",
    "no-data": "No data",
  }

  const accent = statusColor[status]
  // Progress bar fill follows the same threshold rules as the status.
  const barColor =
    status === "no-data"
      ? theme.textMuted
      : data.progress >= 100
        ? theme.emerald
        : data.progress >= 70
          ? theme.amber
          : theme.red

  const pct = Math.max(0, Math.min(100, data.progress))
  const positive = data.change >= 0
  const trendColor = positive ? theme.emerald : theme.red
  const TrendIcon = !hasData ? Minus : positive ? ArrowUpRight : ArrowDownRight

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: "relative",
        background: theme.card,
        border: `1px solid ${hover ? theme.borderHover : theme.border}`,
        borderRadius: 14,
        padding: 18,
        overflow: "hidden",
        boxShadow: hover
          ? theme.mode === "dark"
            ? `${theme.cardShadowHover}, 0 0 0 1px ${accent}22, 0 0 24px ${accent}1f`
            : theme.cardShadowHover
          : theme.cardShadow,
        transform: hover ? "translateY(-2px)" : "translateY(0)",
        transition: "border-color 160ms ease, box-shadow 200ms ease, transform 200ms ease",
      }}
    >
      {/* status accent rail */}
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 14,
          bottom: 14,
          left: 0,
          width: 3,
          borderRadius: 999,
          background: accent,
          opacity: status === "no-data" ? 0.4 : 0.9,
        }}
      />

      {/* top row: name + trend */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
        <span
          style={{
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: 0.3,
            textTransform: "uppercase",
            color: theme.violet,
          }}
        >
          {data.name}
        </span>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 3,
            fontSize: 12,
            fontWeight: 600,
            color: hasData ? trendColor : theme.textMuted,
          }}
        >
          <TrendIcon size={14} strokeWidth={2.5} aria-hidden="true" />
          {hasData ? `${positive ? "+" : ""}${data.change}%` : "—"}
        </span>
      </div>

      {/* middle: current value */}
      <div style={{ fontSize: 30, fontWeight: 700, color: theme.text, marginTop: 10, lineHeight: 1.05 }}>
        {hasData ? data.value : "—"}
      </div>
      <div style={{ fontSize: 12, color: theme.textMuted, marginTop: 4 }}>Target: {data.target}</div>

      {/* progress bar */}
      <div style={{ marginTop: 16 }}>
        <div style={{ height: 6, borderRadius: 999, background: theme.track, overflow: "hidden" }}>
          <div
            style={{
              width: `${pct}%`,
              height: "100%",
              borderRadius: 999,
              background: barColor,
              transition: "width 400ms ease",
            }}
          />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: accent }}>
            {hasData ? `${Math.round(data.progress)}% to target` : statusLabel[status]}
          </span>
          <span
            style={{
              fontSize: 10,
              fontWeight: 600,
              letterSpacing: 0.3,
              textTransform: "uppercase",
              color: accent,
              background: `${accent}1f`,
              borderRadius: 999,
              padding: "2px 8px",
            }}
          >
            {statusLabel[status]}
          </span>
        </div>
      </div>

      {/* bottom: sparkline */}
      <div style={{ marginTop: 14, height: 28 }}>
        {hasData ? (
          <Sparkline data={data.trend!} color={accent} width={240} height={28} />
        ) : (
          <div
            style={{
              height: 28,
              borderRadius: 6,
              border: `1px dashed ${theme.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 10,
              color: theme.textMuted,
            }}
          >
            Awaiting data
          </div>
        )}
      </div>
    </div>
  )
}
