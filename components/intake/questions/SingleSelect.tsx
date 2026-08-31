"use client"
import { useState } from "react"

interface Props {
  options: string[]
  onAnswer: (value: string) => void
  defaultValue?: string | null
}

export default function SingleSelect({ options, onAnswer, defaultValue }: Props) {
  const [lockedOption, setLockedOption] = useState<string | null>(null)

  function handleSelect(option: string) {
    if (lockedOption) return 
    
    if (typeof window !== "undefined" && window.navigator?.vibrate) {
      window.navigator.vibrate(50)
    }
    
    setLockedOption(option)
    
    setTimeout(() => {
      onAnswer(option)
    }, 300)
  }

  return (
    <div className="flex flex-col gap-3 w-full">
      {options.map((option) => {
        const isSelected = lockedOption === option || (!lockedOption && defaultValue === option)
        
        return (
          <button
            key={option}
            onClick={() => handleSelect(option)}
            disabled={lockedOption !== null}
            className={`w-full min-h-[56px] px-5 py-4 rounded-2xl text-left text-base font-medium border-2 transition-all duration-200 active:scale-[0.98]
              ${isSelected
                ? "border-zinc-800 bg-zinc-800 text-white shadow-md scale-[0.98]"
                : "border-zinc-200 bg-white text-zinc-800 hover:border-zinc-400"
              }`}
          >
            <div className="flex justify-between items-center w-full">
              <span>{option}</span>
              {isSelected && <span className="text-white animate-in zoom-in duration-200">✓</span>}
            </div>
          </button>
        )
      })}
    </div>
  )
}