"use client"

import { useState } from "react"
import { BarChart3, PenLine, TrendingUp, Zap, Sun, Moon } from "lucide-react"
import { themes, type Mode } from "@/components/campaign/theme"
import { ContextBar } from "./context-bar"
import { MiniHealth } from "./mini-health"
import { SuggestionChip } from "./suggestion-chip"
import { InputBar } from "./input-bar"

const SUGGESTIONS = [
  { icon: BarChart3, label: "How is performance vs KPI targets?", accentKey: "violet" as const },
  { icon: PenLine, label: "Write a stakeholder update", accentKey: "amber" as const },
  { icon: TrendingUp, label: "Which channel is outperforming?", accentKey: "emerald" as const },
  { icon: Zap, label: "What should we optimise now?", accentKey: "amber" as const },
]

export function CampaignChat({ defaultMode = "dark" }: { defaultMode?: Mode }) {
  const [mode, setMode] = useState<Mode>(defaultMode)
  const [value, setValue] = useState("")
  const theme = themes[mode]

  function handleSend() {
    if (!value.trim()) return
    setValue("")
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: theme.background,
        color: theme.text,
        display: "flex",
        flexDirection: "column",
        transition: "background 200ms ease",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 960,
          margin: "0 auto",
          padding: "20px 20px 0",
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <div style={{ flex: 1 }}>
          <ContextBar theme={theme} channels={["Meta Ads", "Mixpanel"]} />
        </div>
        <button
          type="button"
          onClick={() => setMode(mode === "dark" ? "light" : "dark")}
          aria-label="Toggle color mode"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 40,
            height: 40,
            flexShrink: 0,
            borderRadius: 12,
            cursor: "pointer",
            background: theme.card,
            border: `1px solid ${theme.border}`,
            color: theme.violet,
          }}
        >
          {mode === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>

      <div
        style={{
          flex: 1,
          width: "100%",
          maxWidth: 720,
          margin: "0 auto",
          padding: "20px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          gap: 28,
        }}
      >
        <MiniHealth theme={theme} score={76} />

        <h1
          style={{
            margin: 0,
            fontSize: 26,
            fontWeight: 700,
            color: theme.text,
            letterSpacing: "-0.01em",
            textWrap: "balance",
          }}
        >
          What would you like to know about this campaign?
        </h1>

        <div
          className="campaign-chat-suggestions"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: 12,
            width: "100%",
          }}
        >
          {SUGGESTIONS.map((s) => (
            <SuggestionChip
              key={s.label}
              theme={theme}
              icon={s.icon}
              accent={theme[s.accentKey]}
              label={s.label}
              onClick={() => setValue(s.label)}
            />
          ))}
        </div>
      </div>

      <div
        style={{
          width: "100%",
          maxWidth: 720,
          margin: "0 auto",
          padding: "0 20px 24px",
        }}
      >
        <InputBar theme={theme} value={value} onChange={setValue} onSend={handleSend} />
      </div>
    </div>
  )
}
