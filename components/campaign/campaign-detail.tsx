"use client"

import { useState } from "react"
import { themes, type Mode } from "./theme"
import { Header } from "./header"
import { Timeline } from "./timeline"
import { KpiCards } from "./kpi-cards"
import { HealthDonut } from "./health-donut"
import { Channels } from "./channels"
import { ChatCta } from "./chat-cta"

const tabs = ["Overview", "Campaign Chat", "Snapshots"]

export function CampaignDetail() {
  const [mode, setMode] = useState<Mode>("dark")
  const [activeTab, setActiveTab] = useState("Overview")
  const theme = themes[mode]

  return (
    <div
      style={{
        minHeight: "100vh",
        background: theme.background,
        color: theme.text,
        transition: "background 200ms ease",
      }}
    >
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "32px 24px 64px" }}>
        <Header theme={theme} onToggleMode={() => setMode(mode === "dark" ? "light" : "dark")} />

        {/* tabs */}
        <div
          style={{
            display: "flex",
            gap: 4,
            marginTop: 28,
            marginBottom: 24,
            borderBottom: `1px solid ${theme.border}`,
          }}
        >
          {tabs.map((t) => {
            const active = t === activeTab
            return (
              <button
                key={t}
                type="button"
                onClick={() => setActiveTab(t)}
                style={{
                  position: "relative",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: 14,
                  fontWeight: active ? 600 : 500,
                  color: active ? theme.text : theme.textSecondary,
                  padding: "10px 14px",
                  marginBottom: -1,
                }}
              >
                {t}
                {active && (
                  <span
                    style={{
                      position: "absolute",
                      left: 12,
                      right: 12,
                      bottom: 0,
                      height: 2,
                      borderRadius: 999,
                      background: theme.violetFill,
                    }}
                  />
                )}
              </button>
            )
          })}
        </div>

        {activeTab === "Overview" ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0, 6fr) minmax(0, 4fr)",
              gap: 20,
              alignItems: "start",
            }}
            className="campaign-overview-grid"
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <Timeline theme={theme} />
              <KpiCards theme={theme} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <HealthDonut theme={theme} />
              <Channels theme={theme} />
              <ChatCta theme={theme} />
            </div>
          </div>
        ) : (
          <div
            style={{
              border: `1px dashed ${theme.border}`,
              borderRadius: 14,
              padding: 64,
              textAlign: "center",
              color: theme.textMuted,
              fontSize: 14,
            }}
          >
            {activeTab} coming soon
          </div>
        )}
      </div>
    </div>
  )
}
