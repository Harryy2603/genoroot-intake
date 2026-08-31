"use client"
import { useState } from "react"

interface Props {
  onAnswer: (value: number) => void
  defaultValue?: number | null
}

const DECADES = [
  { label: "Teens (10-19)", base: 10 },
  { label: "20s", base: 20 },
  { label: "30s", base: 30 },
  { label: "40s", base: 40 },
  { label: "50s", base: 50 },
  { label: "60+", base: 60 },
]

export default function NumberInput({ onAnswer, defaultValue }: Props) {
  const defaultDecade = defaultValue ? Math.floor(defaultValue / 10) * 10 : null
  const [selectedDecade, setSelectedDecade] = useState<number | null>(defaultDecade)
  const [selectedYear, setSelectedYear] = useState<number | null>(defaultValue ?? null)

  function triggerHaptic() {
    if (typeof window !== "undefined" && window.navigator?.vibrate) {
      window.navigator.vibrate(50)
    }
  }

  function handleYearSelect(year: number) {
    triggerHaptic()
    setSelectedYear(year)
    // 300ms delay for visual lock-in before advancing
    setTimeout(() => {
      onAnswer(year)
    }, 300)
  }

  return (
    <div className="flex flex-col gap-6 w-full animate-in fade-in slide-in-from-bottom-4 duration-300">
      
      {!selectedDecade ? (
        <div className="flex flex-col gap-3">
          <p className="text-zinc-500 text-sm font-medium mb-2">Kaunse decade mein start hua?</p>
          <div className="grid grid-cols-2 gap-3">
            {DECADES.map((d) => (
              <button
                key={d.base}
                onClick={() => {
                  triggerHaptic()
                  setSelectedDecade(d.base)
                }}
                className="h-16 rounded-2xl text-lg font-medium border-2 border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400 active:scale-95 transition-all"
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
           <div className="flex items-center justify-between mb-2">
            <p className="text-zinc-500 text-sm font-medium">Exact age bataiye</p>
            <button 
              onClick={() => setSelectedDecade(null)}
              className="text-xs text-zinc-400 hover:text-zinc-700 underline"
            >
              Change decade
            </button>
          </div>
          
          <div className="grid grid-cols-5 gap-2">
            {Array.from({ length: 10 }, (_, i) => selectedDecade + i).map((year) => {
              // Cap at 99 years old
              if (year > 99) return null;
              const isSelected = selectedYear === year
              
              return (
                <button
                  key={year}
                  onClick={() => handleYearSelect(year)}
                  className={`h-14 rounded-xl text-lg font-bold border-2 transition-all duration-200 active:scale-90
                    ${isSelected 
                      ? "border-zinc-800 bg-zinc-800 text-white scale-95" 
                      : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400"
                    }`}
                >
                  {year}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}