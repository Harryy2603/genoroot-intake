"use client"
import { useState } from "react"
import VoiceInput from "./VoiceInput"

interface Props {
  onAnswer: (value: boolean, detail?: string) => void
  withDetail?: boolean 
  detailPrompt?: string
  defaultValue?: boolean | null
}

export default function YesNo({ onAnswer, withDetail, detailPrompt, defaultValue }: Props) {
  const [lockedVal, setLockedVal] = useState<boolean | null>(null)
  const [showDetail, setShowDetail] = useState(false)
  const [detail, setDetail] = useState("")

  function handleSelect(val: boolean) {
    if (lockedVal !== null && !showDetail) return
    
    if (typeof window !== "undefined" && window.navigator?.vibrate) {
      window.navigator.vibrate(50)
    }

    setLockedVal(val)

    if (val && withDetail) {
      setShowDetail(true) 
    } else {
      setTimeout(() => {
        onAnswer(val)
      }, 300)
    }
  }

  if (showDetail) {
    return (
      <div className="flex flex-col gap-4 w-full animate-in fade-in slide-in-from-top-2 duration-300">
        <p className="text-zinc-500 text-sm font-medium">{detailPrompt ?? "Please describe:"}</p>
        <VoiceInput
          onTranscript={setDetail}
          placeholder="Bol do ya type karo..."
        />
        <textarea
          value={detail}
          onChange={(e) => setDetail(e.target.value)}
          placeholder="Type here..."
          className="w-full border-2 border-zinc-200 rounded-2xl p-4 text-base resize-none h-28 focus:border-zinc-800 outline-none transition-colors"
          autoFocus
        />
        <button
          onClick={() => onAnswer(true, detail)}
          disabled={!detail.trim()}
          className="w-full h-14 rounded-2xl bg-zinc-800 text-white text-lg font-medium disabled:opacity-30 active:scale-95 transition-all"
        >
          Confirm & Continue →
        </button>
      </div>
    )
  }

  return (
    <div className="flex gap-4 w-full">
      {[true, false].map((val) => {
        const isSelected = lockedVal === val || (!lockedVal && defaultValue === val)
        return (
          <button
            key={String(val)}
            onClick={() => handleSelect(val)}
            className={`flex-1 h-20 rounded-2xl text-xl font-bold border-2 transition-all duration-200 active:scale-95
              ${isSelected
                ? "border-zinc-800 bg-zinc-800 text-white scale-[0.96]"
                : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400"
              }`}
          >
            {val ? "Haan ✓" : "Nahi ✗"}
          </button>
        )
      })}
    </div>
  )
}