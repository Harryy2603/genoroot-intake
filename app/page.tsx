"use client"
import { useState } from "react"
import IntakeFlow from "@/components/intake/IntakeFlow"

export default function Home() {
  const [started, setStarted] = useState(false)

  if (started) return <IntakeFlow />

  return (
    <main className="min-h-screen bg-white flex flex-col items-center justify-center px-5">
      <div className="max-w-sm w-full flex flex-col items-center gap-8 text-center">

        <div className="flex flex-col items-center gap-3">
          <div className="w-16 h-16 rounded-2xl bg-zinc-900 flex items-center justify-center">
            <span className="text-white text-2xl">🌿</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-zinc-800">GenoRoot</h1>
            <p className="text-zinc-400 text-sm">Hair & Scalp Clinic</p>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-zinc-800">
            Namaste! 👋
          </h2>
          <p className="text-zinc-500 text-base leading-relaxed">
            Doctor se milne se pehle, thoda apne baalo ke baare mein batao.
            Sirf <strong>5 minute</strong> lagenge.
          </p>
        </div>

        <div className="w-full bg-zinc-50 rounded-2xl p-5 flex flex-col gap-3 text-left">
          {[
            { icon: "💬", text: "Easy tap-based questions" },
            { icon: "🔊", text: "Listen button for every question" },
            { icon: "🔒", text: "Aapka data safe hai" },
            { icon: "⚡", text: "No typing needed for most questions" },
          ].map(({ icon, text }) => (
            <div key={text} className="flex items-center gap-3">
              <span className="text-lg">{icon}</span>
              <span className="text-sm text-zinc-600">{text}</span>
            </div>
          ))}
        </div>

        {/* Start button */}
        <button
          onClick={() => setStarted(true)}
          className="w-full h-16 rounded-2xl bg-zinc-900 text-white text-lg font-bold hover:bg-zinc-700 active:scale-95 transition-all"
        >
          Shuru Karein →
        </button>

        <p className="text-zinc-300 text-xs">
          Made with care by GenoRoot
        </p>
      </div>
    </main>
  )
}