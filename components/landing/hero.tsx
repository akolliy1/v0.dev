import Image from "next/image"
import { Sparkles, Star } from "lucide-react"
import { DashboardMockup } from "./dashboard-mockup"

const C = {
  background: "#0d0b12",
  card: "#13101a",
  border: "#2a2438",
  text: "#f4f2f8",
  textSecondary: "#a39db3",
  textMuted: "#6f6880",
  violet: "#a78bfa",
  violetFill: "#7c3aed",
  amber: "#f59e0b",
  emerald: "#34d399",
}

const avatars = ["/avatars/a1.png", "/avatars/a2.png", "/avatars/a3.png", "/avatars/a4.png"]

export function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ background: C.background }}
      aria-labelledby="hero-heading"
    >
      {/* dot pattern background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(rgba(124,58,237,0.18) 1px, transparent 1px)`,
          backgroundSize: "26px 26px",
          maskImage: "radial-gradient(ellipse 80% 60% at 50% 30%, #000 40%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 30%, #000 40%, transparent 100%)",
        }}
      />
      {/* violet glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(124,58,237,0.22), transparent 70%)" }}
      />

      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col items-center gap-14 px-6 py-20 lg:flex-row lg:gap-10 lg:py-28">
        {/* Left 55% */}
        <div className="flex w-full flex-col lg:w-[55%]">
          {/* brand */}
          <div className="mb-8 flex items-center gap-2">
            <div
              className="flex h-7 w-7 items-center justify-center rounded-[8px] text-sm font-bold"
              style={{ background: C.violetFill, color: "#fff" }}
            >
              N
            </div>
            <span className="text-base font-semibold tracking-tight" style={{ color: C.text }}>
              Nutmek
            </span>
          </div>

          {/* eyebrow */}
          <div
            className="mb-6 inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium"
            style={{ background: "rgba(124,58,237,0.12)", color: C.violet, border: `1px solid rgba(124,58,237,0.25)` }}
          >
            <Sparkles size={13} />
            AI-Powered Marketing Intelligence
          </div>

          <h1
            id="hero-heading"
            className="text-[40px] font-bold leading-[1.05] tracking-tight text-balance sm:text-[52px]"
            style={{ color: C.text }}
          >
            Stop guessing. Start knowing.
          </h1>

          <p className="mt-5 max-w-md text-base leading-relaxed text-pretty" style={{ color: C.textSecondary }}>
            The intelligence layer for marketing teams. Connect your tools, chat with your data, and monitor every
            campaign in real time.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#"
              className="flex h-11 items-center rounded-full px-6 text-sm font-semibold transition-opacity hover:opacity-90"
              style={{ background: C.violetFill, color: "#fff" }}
            >
              Get started free
            </a>
            <a
              href="#"
              className="group flex h-11 items-center px-2 text-sm font-medium"
              style={{ color: C.violet }}
            >
              <span className="group-hover:underline">See how it works</span>
              <span className="ml-1 transition-transform group-hover:translate-x-0.5">→</span>
            </a>
          </div>

          {/* social proof */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <div className="flex -space-x-2.5">
              {avatars.map((src, i) => (
                <span
                  key={src}
                  className="relative inline-block h-9 w-9 overflow-hidden rounded-full"
                  style={{ border: `2px solid ${C.background}` }}
                >
                  <Image src={src || "/placeholder.svg"} alt={`Marketing team member ${i + 1}`} fill className="object-cover" sizes="36px" />
                </span>
              ))}
            </div>
            <div className="flex flex-col gap-0.5">
              <div className="flex items-center gap-1.5">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={13} fill={C.amber} stroke={C.amber} />
                  ))}
                </div>
                <span className="text-xs font-semibold" style={{ color: C.text }}>
                  4.9/5
                </span>
              </div>
              <span className="text-xs" style={{ color: C.textMuted }}>
                Trusted by 200+ marketing teams in Africa
              </span>
            </div>
          </div>
        </div>

        {/* Right 45% */}
        <div className="flex w-full items-center justify-center lg:w-[45%]" style={{ perspective: "1200px" }}>
          <div className="relative">
            {/* floating metric badge */}
            <div
              className="absolute -left-4 -top-5 z-10 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold shadow-lg sm:-left-6"
              style={{ background: "rgba(52,211,153,0.14)", color: C.emerald, border: `1px solid rgba(52,211,153,0.3)`, backdropFilter: "blur(4px)" }}
            >
              ↑ +23% ROAS this week
            </div>
            <div className="landing-float" style={{ transform: "rotateY(-12deg) rotateX(6deg)" }}>
              <DashboardMockup />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
