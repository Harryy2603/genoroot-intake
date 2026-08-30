"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"

interface Props {
  options: string[]
  onAnswer: (values: string[]) => void
  defaultValue?: string[]
  exclusiveOption?: string 
}

export default function MultiSelect({ options, onAnswer, defaultValue = [], exclusiveOption }: Props) {
  const [selected, setSelected] = useState<string[]>(defaultValue)

  function toggle(option: string) {
    if (option === exclusiveOption) {
      setSelected(selected.includes(option) ? [] : [option])
      return
    }
    const withoutExclusive = selected.filter(s => s !== exclusiveOption)
    if (withoutExclusive.includes(option)) {
      setSelected(withoutExclusive.filter(s => s !== option))
    } else {
      setSelected([...withoutExclusive, option])
    }
  }

  const isValid = selected.length > 0

  return (
    <div className="flex flex-col gap-3 w-full">
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option}
            onClick={() => toggle(option)}
            className={`px-4 py-3 rounded-2xl text-sm font-medium border-2 transition-all active:scale-95 text-left
              ${selected.includes(option)
                ? "border-zinc-800 bg-zinc-800 text-white"
                : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400"
              }`}
          >
            {option}
          </button>
        ))}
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