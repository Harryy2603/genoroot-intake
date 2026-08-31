"use client"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

interface Props {
  options: string[]
  onAnswer: (values: string[]) => void
  defaultValue?: string[]
  exclusiveOption?: string
  illustrations?: Record<string, string>
  inferredOptions?: string[] // NEW PROP
}

export default function MultiSelect({
  options,
  onAnswer,
  defaultValue = [],
  exclusiveOption,
  illustrations,
  inferredOptions = [],
}: Props) {
  const [selected, setSelected] = useState<string[]>(defaultValue)

  // Ensure inferred options are automatically selected on mount if not already
  useEffect(() => {
    if (inferredOptions.length > 0) {
      const toAdd = inferredOptions.filter(opt => !selected.includes(opt))
      if (toAdd.length > 0) {
        setSelected(prev => [...prev, ...toAdd])
      }
    }
  }, [inferredOptions])

  function toggle(option: string) {
    if (typeof window !== "undefined" && window.navigator?.vibrate) {
      window.navigator.vibrate(30)
    }

    if (option === exclusiveOption) {
      setSelected(selected.includes(option) ? [] : [option])
      return
    }
    const withoutExclusive = selected.filter((s) => s !== exclusiveOption)
    if (withoutExclusive.includes(option)) {
      setSelected(withoutExclusive.filter((s) => s !== option))
    } else {
      setSelected([...withoutExclusive, option])
    }
  }

  const isValid = selected.length > 0
  const hasIllustrations = !!illustrations
  
  const buttonText = selected.length > 0 
    ? `Confirm ${selected.length} selection${selected.length > 1 ? 's' : ''} →`
    : "Next →"

  return (
    <div className="flex flex-col gap-5 w-full">
      <div className={hasIllustrations ? "grid grid-cols-2 gap-3" : "flex flex-wrap gap-2"}>
        {options.map((option) => {
          const isSelected = selected.includes(option)
          const isInferred = inferredOptions.includes(option)
          const imgSrc = illustrations?.[option]

          if (imgSrc) {
            return (
              <button
                key={option}
                onClick={() => toggle(option)}
                className={`flex flex-col items-center gap-2 p-3 rounded-2xl border-2 transition-all duration-200 active:scale-95
                  ${isSelected
                    ? "border-zinc-800 bg-zinc-50 shadow-sm"
                    : "border-zinc-200 bg-white hover:border-zinc-400"
                  }`}
              >
                <Image src={imgSrc} alt={option} width={80} height={66} className="w-full max-w-[80px]" />
                <span className={`text-xs font-medium text-center leading-tight transition-colors ${isSelected ? "text-zinc-800" : "text-zinc-500"}`}>
                  {option}
                </span>
                {isSelected && (
                  <div className="absolute top-2 right-2 bg-zinc-800 text-white rounded-full p-0.5 animate-in zoom-in">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  </div>
                )}
              </button>
            )
          }
          return (
            <button
              key={option}
              onClick={() => toggle(option)}
              className={`relative px-5 py-3 rounded-2xl text-sm font-medium border-2 transition-all duration-200 active:scale-95 text-left flex flex-col gap-1
                ${isSelected
                  ? "border-zinc-800 bg-zinc-800 text-white shadow-md scale-[0.98]"
                  : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400"
                }`}
            >
              <div className="flex items-center justify-between w-full gap-4">
                <span>{option}</span>
                {isSelected && <span>✓</span>}
              </div>
              {/* THE MAGIC BADGE */}
              {isInferred && (
                <span className={`text-[10px] px-2 py-0.5 rounded-full w-fit ${isSelected ? "bg-white/20 text-white" : "bg-purple-100 text-purple-700"}`}>
                  ✨ Inferred from previous answer
                </span>
              )}
            </button>
          )
        })}
      </div>

      <div className="pt-2 sticky bottom-4 bg-white/80 backdrop-blur-sm z-10 rounded-2xl">
        <Button
          onClick={() => isValid && onAnswer(selected)}
          disabled={!isValid}
          className="w-full h-14 text-lg font-medium rounded-2xl bg-zinc-800 hover:bg-zinc-700 disabled:opacity-30 shadow-lg transition-all"
        >
          {buttonText}
        </Button>
      </div>
    </div>
  )
}