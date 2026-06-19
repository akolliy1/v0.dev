"use client"

import { MessageSquareText, ArrowRight } from "lucide-react"
import type { Theme } from "./theme"

export function ChatCta({ theme }: { theme: Theme }) {
  return (
    <button
      type="button"
      style={{
        width: "100%",
        textAlign: "left",
        border: "none",
        cursor: "pointer",
        borderRadius: 14,
        padding: 20,
        color: "#ffffff",
        background: `linear-gradient(135deg, ${theme.violetFill} 0%, #9333ea 100%)`,
        boxShadow: `0 8px 24px ${theme.violetFill}59`,
        display: "flex",
        alignItems: "center",
        gap: 14,
      }}
    >
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: 11,
          background: "rgba(255,255,255,0.18)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <MessageSquareText size={20} color="#ffffff" />
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: 700 }}>Chat in campaign context</div>
        <div style={{ fontSize: 12, opacity: 0.85, marginTop: 2 }}>
          Ask the AI about pacing, anomalies & next moves
        </div>
      </div>
      <ArrowRight size={18} color="#ffffff" style={{ flexShrink: 0 }} />
    </button>
  )
}
