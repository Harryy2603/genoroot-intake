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
  const [selected, setSelected] = useState<boolean | null>(defaultValue ?? null)
  const [detail, setDetail] = useState("")
  const [showDetail, setShowDetail] = useState(false)

  function handleSelect(val: boolean) {
    setSelected(val)
    if (val && withDetail) {
      setShowDetail(true)
    } else {
      onAnswer(val)
    }
  }

  if (showDetail) {
    return (
      <div className="flex flex-col gap-4 w-full">
        <p className="text-zinc-500 text-sm">{detailPrompt ?? "Please describe:"}</p>
        <VoiceInput
          onTranscript={setDetail}
          placeholder="Bol do ya type karo..."
        />
        <textarea
          value={detail}
          onChange={(e) => setDetail(e.target.value)}
          placeholder="Type here..."
          className="w-full border-2 border-zinc-200 rounded-2xl p-4 text-base resize-none h-28 focus:border-zinc-800 outline-none"
        />
        <button
          onClick={() => onAnswer(true, detail)}
          disabled={!detail.trim()}
          className="w-full h-14 rounded-2xl bg-zinc-800 text-white text-lg font-medium disabled:opacity-30"
        >
          Next →
        </button>
      </div>
    )
  }

  return (
    <div className="flex gap-4 w-full">
      {[true, false].map((val) => (
        <button
          key={String(val)}
          onClick={() => handleSelect(val)}
          className={`flex-1 h-20 rounded-2xl text-xl font-bold border-2 transition-all active:scale-95
            ${selected === val
              ? "border-zinc-800 bg-zinc-800 text-white"
              : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400"
            }`}
        >
          {val ? "Haan ✓" : "Nahi ✗"}
        </button>
      ))}
    </div>
  )
}