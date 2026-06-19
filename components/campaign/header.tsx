"use client"

import { Pencil, Calendar, Sun, Moon } from "lucide-react"
import type { Theme, Mode } from "./theme"

const badges = ["Meta Ads", "Mixpanel", "Google Analytics"]

interface HeaderProps {
  theme: Theme
  onToggleMode: () => void
}

export function Header({ theme, onToggleMode }: HeaderProps) {
  return (
    <header style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            <h1 style={{ fontSize: 24, fontWeight: 700, color: theme.text, margin: 0, letterSpacing: -0.3 }}>
              Pepsi Lagos Watch Party Q3
            </h1>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: 0.5,
                color: theme.emerald,
                background: `${theme.emerald}1f`,
                padding: "4px 10px",
                borderRadius: 999,
              }}
            >
              <span className="campaign-pulse" style={{ width: 7, height: 7, borderRadius: 999, background: theme.emerald }} />
              LIVE
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, color: theme.textSecondary }}>
              <Calendar size={14} />
              Jul 15 – Aug 27, 2026
            </span>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {badges.map((b) => (
                <span
                  key={b}
                  style={{
                    fontSize: 12,
                    fontWeight: 500,
                    color: theme.violet,
                    background: `${theme.violetFill}14`,
                    border: `1px solid ${theme.border}`,
                    padding: "4px 10px",
                    borderRadius: 8,
                  }}
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button
            type="button"
            onClick={onToggleMode}
            aria-label="Toggle color mode"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 38,
              height: 38,
              borderRadius: 10,
              cursor: "pointer",
              color: theme.textSecondary,
              background: theme.card,
              border: `1px solid ${theme.border}`,
            }}
          >
            {theme.mode === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            type="button"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 7,
              fontSize: 13,
              fontWeight: 600,
              color: "#ffffff",
              background: theme.violetFill,
              border: "none",
              cursor: "pointer",
              padding: "9px 16px",
              borderRadius: 10,
            }}
          >
            <Pencil size={14} />
            Edit
          </button>
        </div>
      </div>
    </header>
  )
}

export type { Mode }
