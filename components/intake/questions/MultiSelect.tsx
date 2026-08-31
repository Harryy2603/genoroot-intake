"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

interface Props {
  options: string[]
  onAnswer: (values: string[]) => void
  defaultValue?: string[]
  exclusiveOption?: string
  illustrations?: Record<string, string> 

export default function MultiSelect({
  options,
  onAnswer,
  defaultValue = [],
  exclusiveOption,
  illustrations,
}: Props) {
  const [selected, setSelected] = useState<string[]>(defaultValue)

  function toggle(option: string) {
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

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Grid layout for illustrated options */}
      <div className={hasIllustrations
        ? "grid grid-cols-2 gap-3"
        : "flex flex-wrap gap-2"
      }>
        {options.map((option) => {
          const isSelected = selected.includes(option)
          const imgSrc = illustrations?.[option]

          if (imgSrc) {
            return (
              <button
                key={option}
                onClick={() => toggle(option)}
                className={`flex flex-col items-center gap-2 p-3 rounded-2xl border-2 transition-all active:scale-95
                  ${isSelected
                    ? "border-zinc-800 bg-zinc-50"
                    : "border-zinc-200 bg-white hover:border-zinc-400"
                  }`}
              >
                <Image
                  src={imgSrc}
                  alt={option}
                  width={80}
                  height={66}
                  className="w-full max-w-[80px]"
                />
                <span className={`text-xs font-medium text-center leading-tight
                  ${isSelected ? "text-zinc-800" : "text-zinc-500"}`}>
                  {option}
                </span>
                {isSelected && (
                  <span className="text-xs text-zinc-800 font-bold">✓</span>
                )}
              </button>
            )
          }
          return (
            <button
              key={option}
              onClick={() => toggle(option)}
              className={`px-4 py-3 rounded-2xl text-sm font-medium border-2 transition-all active:scale-95 text-left
                ${isSelected
                  ? "border-zinc-800 bg-zinc-800 text-white"
                  : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400"
                }`}
            >
              {option}
            </button>
          )
        })}
      </div>

      <Button
        onClick={() => isValid && onAnswer(selected)}
        disabled={!isValid}
        className="w-full h-14 text-lg rounded-2xl bg-zinc-800 hover:bg-zinc-700 disabled:opacity-30 mt-2"
      >
        Next →
      </Button>
    </div>
  )
}