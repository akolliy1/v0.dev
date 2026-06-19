"use client"

import { useState, type CSSProperties, type ReactNode } from "react"
import type { Theme } from "./theme"

interface CardProps {
  theme: Theme
  children: ReactNode
  className?: string
  style?: CSSProperties
  elevated?: boolean
}

export function Card({ theme, children, className, style, elevated }: CardProps) {
  const [hover, setHover] = useState(false)

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={className}
      style={{
        background: elevated ? theme.elevated : theme.card,
        border: `1px solid ${hover ? theme.borderHover : theme.border}`,
        borderRadius: 14,
        boxShadow: hover ? theme.cardShadowHover : theme.cardShadow,
        transition: "border-color 160ms ease, box-shadow 160ms ease",
        ...style,
      }}
    >
      {children}
    </div>
  )
}
