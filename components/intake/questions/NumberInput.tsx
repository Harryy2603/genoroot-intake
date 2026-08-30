"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"

interface Props {
  onAnswer: (value: number) => void
  defaultValue?: number | null
}

export default function NumberInput({ onAnswer, defaultValue }: Props) {
  const [value, setValue] = useState<string>(defaultValue?.toString() ?? "")
  const isValid = value !== "" && Number(value) > 0 && Number(value) < 100

  return (
    <div className="flex flex-col items-center gap-6 w-full">
      <input
        type="number"
        inputMode="numeric"
        min={1}
        max={99}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="e.g. 28"
        className="w-40 text-center text-5xl font-bold border-b-2 border-zinc-300 focus:border-zinc-800 outline-none bg-transparent py-2 text-zinc-800 placeholder:text-zinc-300"
        autoFocus
      />
      <p className="text-sm text-zinc-400">Age (in years)</p>
      <Button
        onClick={() => isValid && onAnswer(Number(value))}
        disabled={!isValid}
        className="w-full max-w-xs h-14 text-lg rounded-2xl bg-zinc-800 hover:bg-zinc-700 disabled:opacity-30"
      >
        Next →
      </Button>
    </div>
  )
}