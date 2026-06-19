import type { Theme } from "./theme"
import { KpiCard, type KpiCardData } from "./kpi-card"

const kpis: KpiCardData[] = [
  {
    name: "ROAS",
    value: "4.2x",
    target: "4.0x",
    progress: 105,
    change: 12,
    trend: [3.1, 3.4, 3.3, 3.7, 3.9, 4.0, 4.2],
  },
  {
    name: "Reach",
    value: "3.8M",
    target: "5.0M",
    progress: 76,
    change: 8,
    trend: [1.2, 1.8, 2.1, 2.6, 3.0, 3.4, 3.8],
  },
  {
    name: "Sign-ups",
    value: "11.6K",
    target: "20K",
    progress: 58,
    change: -6,
    trend: [2, 4, 7, 9, 10, 11, 11.6],
  },
  {
    name: "Conversions",
    value: "—",
    target: "1.5K",
    progress: 0,
    change: 0,
  },
]

export function KpiCards({ theme }: { theme: Theme }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        gap: 16,
      }}
    >
      {kpis.map((k) => (
        <KpiCard key={k.name} theme={theme} data={k} />
      ))}
    </div>
  )
}
