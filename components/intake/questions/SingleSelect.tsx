"use client"

interface Props {
  options: string[]
  onAnswer: (value: string) => void
  defaultValue?: string | null
}

export default function SingleSelect({ options, onAnswer, defaultValue }: Props) {
  return (
    <div className="flex flex-col gap-3 w-full">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onAnswer(option)}
          className={`w-full min-h-[56px] px-5 py-3 rounded-2xl text-left text-base font-medium border-2 transition-all active:scale-95
            ${defaultValue === option
              ? "border-zinc-800 bg-zinc-800 text-white"
              : "border-zinc-200 bg-white text-zinc-800 hover:border-zinc-400"
            }`}
        >
          {option}
        </button>
      ))}
    </div>
  )
}