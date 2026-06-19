"use client"

import { useState, type KeyboardEvent } from "react"
import { ArrowUp } from "lucide-react"
import type { Theme } from "@/components/campaign/theme"

interface InputBarProps {
  theme: Theme
  value: string
  onChange: (v: string) => void
  onSend: () => void
}

export function InputBar({ theme, value, onChange, onSend }: InputBarProps) {
  const [focus, setFocus] = useState(false)
  const canSend = value.trim().length > 0

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      if (canSend) onSend()
    }
  }

  return (
    <div>
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          gap: 10,
          background: theme.card,
          border: `1px solid ${focus ? theme.borderHover : theme.border}`,
          borderRadius: 16,
          boxShadow: focus ? theme.cardShadowHover : theme.cardShadow,
          padding: 10,
          transition: "border-color 160ms ease, box-shadow 160ms ease",
        }}
      >
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          rows={1}
          placeholder="Ask anything about this campaign…"
          aria-label="Message"
          style={{
            flex: 1,
            resize: "none",
            border: "none",
            outline: "none",
            background: "transparent",
            color: theme.text,
            fontSize: 14,
            lineHeight: 1.5,
            font: "inherit",
            padding: "8px 6px",
            maxHeight: 160,
          }}
        />
        <button
          type="button"
          onClick={() => canSend && onSend()}
          disabled={!canSend}
          aria-label="Send message"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 38,
            height: 38,
            flexShrink: 0,
            borderRadius: 999,
            border: "none",
            cursor: canSend ? "pointer" : "not-allowed",
            background: canSend ? theme.violetFill : theme.track,
            color: canSend ? "#ffffff" : theme.textMuted,
            transition: "background 160ms ease",
          }}
        >
          <ArrowUp size={18} strokeWidth={2.5} />
        </button>
      </div>
      <p
        style={{
          margin: "8px 2px 0",
          fontSize: 12,
          color: theme.textMuted,
        }}
      >
        Shift+Enter for new line · Scoped to campaign dates
      </p>
    </div>
  )
}
