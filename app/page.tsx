"use client"
import { useState } from "react"
import IntakeFlow from "@/components/intake/IntakeFlow"

export default function Home() {
  const [started, setStarted] = useState(false)

  if (started) return <IntakeFlow />

  return (
    <main className="min-h-screen bg-white flex flex-col">

      {/* Top accent */}
      <div className="h-1 bg-zinc-900 w-full" />

      <div className="flex-1 flex flex-col items-center justify-center px-5 py-12">
        <div className="max-w-sm w-full flex flex-col gap-8">

          {/* Brand */}
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center">
                <span className="text-lg">🌿</span>
              </div>
              <div>
                <h1 className="text-lg font-bold text-zinc-800 leading-none">
                  GenoRoot
                </h1>
                <p className="text-xs text-zinc-400">Hair & Scalp Clinic</p>
              </div>
            </div>
          </div>

          {/* Hero message */}
          <div className="flex flex-col gap-3">
            <h2 className="text-3xl font-bold text-zinc-800 leading-tight">
              Baalon ki problem stress deti hai.
            </h2>
            <p className="text-zinc-500 text-base leading-relaxed">
              Doctor se milne se pehle, bas thoda batao — taaki wo pehle se
              taiyaar hon aur aapko baar baar same cheezein na batani padein.
            </p>
          </div>

          {/* What to expect */}
          <div className="flex flex-col gap-2">
            {[
              { icon: "👆", text: "Mostly tap karo — type karne ki zarurat nahi" },
              { icon: "🔊", text: "Samajh na aaye toh sun sakte ho" },
              { icon: "⚡", text: "Sirf 4-5 minute lagenge" },
              { icon: "🔒", text: "Aapka data safe aur private hai" },
            ].map(({ icon, text }) => (
              <div key={text} className="flex items-center gap-3 py-1">
                <span className="text-base w-6 text-center">{icon}</span>
                <span className="text-sm text-zinc-600">{text}</span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="flex flex-col gap-3">
            <button
              onClick={() => setStarted(true)}
              className="w-full h-16 rounded-2xl bg-zinc-900 text-white text-lg font-bold hover:bg-zinc-700 active:scale-95 transition-all shadow-lg shadow-zinc-200"
            >
              Shuru Karein →
            </button>
            <p className="text-center text-xs text-zinc-300">
              Koi account nahi banana — seedha shuru karein
            </p>
          </div>

        </div>
      </div>

      {/* Bottom accent */}
      <div className="px-5 pb-6 text-center">
        <p className="text-xs text-zinc-200">GenoRoot Hair & Scalp Clinic</p>
      </div>

    </main>
  )
}