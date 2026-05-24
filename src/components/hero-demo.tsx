"use client"

import { WebGLShader } from "@/components/ui/web-gl-shader"
import { LiquidButton } from "@/components/ui/liquid-glass-button"

export function HeroDemo() {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-black px-4">
      <WebGLShader />

      <div className="relative z-10 mx-auto w-full max-w-4xl border border-white/10 bg-black/40 p-2 backdrop-blur-sm">
        <main className="relative overflow-hidden border border-white/10 py-16 md:py-24">
          
          
          <div className="mb-8 flex flex-col items-center justify-center">
            <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-2xl border border-cyan-500/30 bg-cyan-500/10 shadow-[0_0_40px_rgba(34,211,238,0.25)]">
              <span className="text-3xl font-black tracking-tight text-cyan-400">
                BI
              </span>
            </div>

            <h2 className="text-center text-xl font-semibold tracking-[0.3em] text-white/80 uppercase">
              Busily IT Solutions
            </h2>
          </div>

          {/* Main Heading */}
          <h1 className="mb-6 text-center text-5xl font-extrabold tracking-tight text-white md:text-7xl">
            Coming Soon
          </h1>

          {/* Description */}
          <p className="mx-auto max-w-2xl px-6 text-center text-sm leading-relaxed text-white/60 md:text-base lg:text-lg">
            We are building something modern, powerful, and innovative for
            businesses that want to grow digitally. Our new website is under
            development and will launch soon.
          </p>

          {/* Status */}
          <div className="my-10 flex items-center justify-center gap-2">
            <span className="relative flex h-3 w-3 items-center justify-center">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400"></span>
            </span>

            <p className="text-sm font-medium text-cyan-400">
              Website Under Development
            </p>
          </div>

          {/* Button */}
          <div className="flex justify-center">
            <LiquidButton
              className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-8 text-white hover:bg-cyan-500/20"
              size="xl"
            >
              Launching Soon
            </LiquidButton>
          </div>
        </main>
      </div>
    </div>
  )
}