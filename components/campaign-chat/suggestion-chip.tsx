"use client"

import { useState } from "react"
import type { Theme } from "@/components/campaign/theme"
import type { LucideIcon } from "lucide-react"

interface SuggestionChipProps {
  theme: Theme
  icon: LucideIcon
  accent: string
  label: string
  onClick: () => void
}

export function SuggestionChip({ theme, icon: Icon, accent, label, onClick }: SuggestionChipProps) {
  const [hover, setHover] = useState(false)

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        width: "100%",
        textAlign: "left",
        cursor: "pointer",
        background: theme.card,
        border: `1px solid ${hover ? theme.borderHover : theme.border}`,
        borderRadius: 14,
        boxShadow: hover ? theme.cardShadowHover : theme.cardShadow,
        padding: "14px 16px",
        transition: "border-color 160ms ease, box-shadow 160ms ease",
        font: "inherit",
      }}
    >
      <span
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 36,
          height: 36,
          flexShrink: 0,
          borderRadius: 10,
          color: accent,
          background:
            theme.mode === "dark"
              ? "rgba(255,255,255,0.04)"
              : "rgba(124,58,237,0.06)",
        }}
      >
        <Icon size={18} strokeWidth={2} />
      </span>
      <span style={{ fontSize: 14, fontWeight: 500, color: theme.text }}>{label}</span>
    </button>
  )
}
