"use client"

import { useState } from "react"
import type { Theme } from "./theme"

/**
 * A megaphone illustration built entirely from layered divs, gradients and
 * box-shadows to fake depth — no external image dependencies. Sparkles float
 * around it with a subtle animation.
 */
function Megaphone3D({ theme }: { theme: Theme }) {
  const sparkles = [
    { top: 2, left: 4, size: 10, delay: "0s" },
    { top: 10, left: 62, size: 7, delay: "0.6s" },
    { top: 54, left: 70, size: 9, delay: "1.2s" },
  ]

  return (
    <div style={{ position: "relative", width: 80, height: 80 }}>
      {/* glow base */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "50%",
          background: `radial-gradient(circle at 50% 50%, ${theme.violetFill}40, transparent 68%)`,
          filter: "blur(2px)",
        }}
      />

      {/* floating megaphone */}
      <div
        className="megaphone-float"
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ position: "relative", width: 52, height: 40 }}>
          {/* cone / horn */}
          <div
            style={{
              position: "absolute",
              left: 6,
              top: 6,
              width: 30,
              height: 28,
              borderRadius: "6px 16px 16px 6px / 8px 20px 20px 8px",
              background: "linear-gradient(135deg, #a78bfa 0%, #7c3aed 55%, #5b21b6 100%)",
              boxShadow:
                "inset 2px 2px 4px rgba(255,255,255,0.35), inset -3px -3px 6px rgba(49,16,99,0.6), 0 6px 14px rgba(91,33,182,0.45)",
              transform: "skewY(-4deg)",
            }}
          />
          {/* mouth rim */}
          <div
            style={{
              position: "absolute",
              left: 30,
              top: 1,
              width: 16,
              height: 38,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #c4b5fd 0%, #8b5cf6 70%)",
              boxShadow: "inset 2px 0 4px rgba(255,255,255,0.45), inset -2px 0 5px rgba(49,16,99,0.5)",
            }}
          />
          {/* handle */}
          <div
            style={{
              position: "absolute",
              left: 14,
              top: 30,
              width: 8,
              height: 14,
              borderRadius: "0 0 4px 4px",
              background: "linear-gradient(180deg, #6d28d9, #4c1d95)",
              boxShadow: "0 3px 6px rgba(76,29,149,0.4)",
            }}
          />
        </div>
      </div>

      {/* sparkles */}
      {sparkles.map((s, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="megaphone-sparkle"
          style={{
            position: "absolute",
            top: s.top,
            left: s.left,
            width: s.size,
            height: s.size,
            animationDelay: s.delay,
            background: `radial-gradient(circle, #ffffff 0%, ${theme.violet} 60%, transparent 70%)`,
            clipPath:
              "polygon(50% 0%, 60% 40%, 100% 50%, 60% 60%, 50% 100%, 40% 60%, 0% 50%, 40% 40%)",
          }}
        />
      ))}
    </div>
  )
}

interface EmptyState3DProps {
  theme: Theme
  onCreate?: () => void
}

export function EmptyState3D({ theme, onCreate }: EmptyState3DProps) {
  const [hover, setHover] = useState(false)

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: 16,
        padding: "56px 24px",
        background: theme.background,
        border: `1px solid ${theme.border}`,
        borderRadius: 14,
      }}
    >
      <div style={{ marginBottom: 4 }}>
        <Megaphone3D theme={theme} />
      </div>

      <h3 style={{ fontSize: 18, fontWeight: 600, color: theme.text, margin: 0 }}>No campaigns yet</h3>

      <p style={{ fontSize: 13, lineHeight: 1.55, color: theme.textSecondary, margin: 0, maxWidth: 340 }}>
        Create your first campaign to monitor performance, set KPI targets, and chat with your data in context.
      </p>

      <button
        type="button"
        onClick={onCreate}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{
          marginTop: 4,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          height: 36,
          padding: "0 20px",
          fontSize: 13,
          fontWeight: 600,
          color: "#ffffff",
          background: hover ? "#6d28d9" : theme.violetFill,
          border: "none",
          borderRadius: 999,
          cursor: "pointer",
          boxShadow: hover ? `0 6px 18px ${theme.violetFill}55` : `0 2px 8px ${theme.violetFill}33`,
          transition: "background 160ms ease, box-shadow 160ms ease",
        }}
      >
        Create Campaign
      </button>

      <a
        href="#"
        style={{
          fontSize: 13,
          color: theme.violet,
          textDecoration: "underline",
          textUnderlineOffset: 2,
        }}
      >
        Learn more about Campaign Intelligence
      </a>
    </div>
  )
}
