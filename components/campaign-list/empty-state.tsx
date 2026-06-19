"use client"

import Image from "next/image"
import { Plus } from "lucide-react"
import type { Theme } from "@/components/campaign/theme"

interface EmptyStateProps {
  theme: Theme
}

export function EmptyState({ theme }: EmptyStateProps) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: 18,
        padding: "64px 24px",
        background: theme.card,
        border: `1px dashed ${theme.border}`,
        borderRadius: 14,
      }}
    >
      <div
        style={{
          width: 140,
          height: 140,
          borderRadius: 20,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: `${theme.violetFill}12`,
        }}
      >
        <Image src="/campaign/megaphone-3d.png" alt="Megaphone illustration" width={120} height={120} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <h3 style={{ fontSize: 18, fontWeight: 700, color: theme.text, margin: 0 }}>No campaigns yet</h3>
        <p style={{ fontSize: 14, color: theme.textSecondary, margin: 0, maxWidth: 320 }}>
          Create your first campaign to start monitoring performance end-to-end.
        </p>
      </div>
      <button
        type="button"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 7,
          fontSize: 13.5,
          fontWeight: 600,
          color: "#ffffff",
          background: theme.violetFill,
          border: "none",
          cursor: "pointer",
          padding: "10px 18px",
          borderRadius: 10,
        }}
      >
        <Plus size={16} />
        New Campaign
      </button>
    </div>
  )
}
