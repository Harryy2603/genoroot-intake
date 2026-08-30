"use client"
import { useState } from "react"
import { HabitData, SmokingSeverity, WashFrequency } from "@/lib/types"
import VoiceInput from "./VoiceInput"

interface Props {
  onAnswer: (habits: HabitData) => void
  defaultValue?: HabitData
}

type HabitStep =
  | "smoking"
  | "smoking_severity"
  | "alcohol"
  | "hard_water"
  | "wash_frequency"
  | "heating_tools"
  | "salon"
  | "salon_detail"
  | "done"

export default function HabitsFlow({ onAnswer, defaultValue }: Props) {
  const [step, setStep] = useState<HabitStep>("smoking")
  const [data, setData] = useState<HabitData>(
    defaultValue ?? {
      smoking: false,
      alcohol: false,
      hard_water: false,
      hair_wash_frequency: null,
      heating_tools_styling_chemicals: false,
      salon_treatments: false,
    }
  )

  function update(partial: Partial<HabitData>) {
    setData((prev) => ({ ...prev, ...partial }))
  }

  function YesNoButtons({
    onYes,
    onNo,
  }: {
    onYes: () => void
    onNo: () => void
  }) {
    return (
      <div className="flex gap-4 w-full">
        <button
          onClick={onYes}
          className="flex-1 h-20 rounded-2xl text-xl font-bold border-2 border-zinc-200 bg-white text-zinc-700 hover:border-zinc-800 active:scale-95 transition-all"
        >
          Haan ✓
        </button>
        <button
          onClick={onNo}
          className="flex-1 h-20 rounded-2xl text-xl font-bold border-2 border-zinc-200 bg-white text-zinc-700 hover:border-zinc-800 active:scale-95 transition-all"
        >
          Nahi ✗
        </button>
      </div>
    )
  }

  // Step: Smoking
  if (step === "smoking") {
    return (
      <div className="flex flex-col gap-6 w-full">
        <p className="text-zinc-500 text-sm font-medium uppercase tracking-wide">
          Habits · 1 of 6
        </p>
        <h2 className="text-2xl font-bold text-zinc-800">
          Kya aap smoking karte hain?
        </h2>
        <YesNoButtons
          onYes={() => {
            update({ smoking: true })
            setStep("smoking_severity")
          }}
          onNo={() => {
            update({ smoking: false, smoking_severity: undefined })
            setStep("alcohol")
          }}
        />
      </div>
    )
  }

  // Step: Smoking severity
  if (step === "smoking_severity") {
    const options: SmokingSeverity[] = [
      "Mild <5/day",
      "Moderate 5-10/day",
      "Severe >10/day",
    ]
    return (
      <div className="flex flex-col gap-6 w-full">
        <p className="text-zinc-500 text-sm font-medium uppercase tracking-wide">
          Habits · 1 of 6
        </p>
        <h2 className="text-2xl font-bold text-zinc-800">
          Din mein kitne cigarettes?
        </h2>
        <div className="flex flex-col gap-3">
          {options.map((opt) => (
            <button
              key={opt}
              onClick={() => {
                update({ smoking_severity: opt })
                setStep("alcohol")
              }}
              className="w-full min-h-[56px] px-5 py-3 rounded-2xl text-left text-base font-medium border-2 border-zinc-200 bg-white text-zinc-800 hover:border-zinc-800 active:scale-95 transition-all"
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    )
  }

  // Step: Alcohol
  if (step === "alcohol") {
    return (
      <div className="flex flex-col gap-6 w-full">
        <p className="text-zinc-500 text-sm font-medium uppercase tracking-wide">
          Habits · 2 of 6
        </p>
        <h2 className="text-2xl font-bold text-zinc-800">
          Kya aap alcohol lete hain?
        </h2>
        <YesNoButtons
          onYes={() => {
            update({ alcohol: true })
            setStep("hard_water")
          }}
          onNo={() => {
            update({ alcohol: false })
            setStep("hard_water")
          }}
        />
      </div>
    )
  }

  // Step: Hard water
  if (step === "hard_water") {
    return (
      <div className="flex flex-col gap-6 w-full">
        <p className="text-zinc-500 text-sm font-medium uppercase tracking-wide">
          Habits · 3 of 6
        </p>
        <h2 className="text-2xl font-bold text-zinc-800">
          Ghar mein hard water se baal dhote hain?
        </h2>
        <p className="text-zinc-400 text-sm -mt-3">
          Hard water mein minerals zyada hote hain — usually bore well ya tanker water
        </p>
        <YesNoButtons
          onYes={() => {
            update({ hard_water: true })
            setStep("wash_frequency")
          }}
          onNo={() => {
            update({ hard_water: false })
            setStep("wash_frequency")
          }}
        />
      </div>
    )
  }

  // Step: Wash frequency
  if (step === "wash_frequency") {
    const options: WashFrequency[] = ["Daily", "Alternate Days", "Weekly"]
    return (
      <div className="flex flex-col gap-6 w-full">
        <p className="text-zinc-500 text-sm font-medium uppercase tracking-wide">
          Habits · 4 of 6
        </p>
        <h2 className="text-2xl font-bold text-zinc-800">
          Baal kitni baar dhote hain?
        </h2>
        <div className="flex flex-col gap-3">
          {options.map((opt) => (
            <button
              key={opt}
              onClick={() => {
                update({ hair_wash_frequency: opt })
                setStep("heating_tools")
              }}
              className="w-full min-h-[56px] px-5 py-3 rounded-2xl text-left text-base font-medium border-2 border-zinc-200 bg-white text-zinc-800 hover:border-zinc-800 active:scale-95 transition-all"
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    )
  }

  // Step: Heating tools
  if (step === "heating_tools") {
    return (
      <div className="flex flex-col gap-6 w-full">
        <p className="text-zinc-500 text-sm font-medium uppercase tracking-wide">
          Habits · 5 of 6
        </p>
        <h2 className="text-2xl font-bold text-zinc-800">
          Hair dryer, straightener, ya chemical treatments use karte hain?
        </h2>
        <YesNoButtons
          onYes={() => {
            update({ heating_tools_styling_chemicals: true })
            setStep("salon")
          }}
          onNo={() => {
            update({ heating_tools_styling_chemicals: false })
            setStep("salon")
          }}
        />
      </div>
    )
  }

  // Step: Salon treatments
  if (step === "salon") {
    return (
      <div className="flex flex-col gap-6 w-full">
        <p className="text-zinc-500 text-sm font-medium uppercase tracking-wide">
          Habits · 6 of 6
        </p>
        <h2 className="text-2xl font-bold text-zinc-800">
          Koi salon treatment liya hai? (keratin, rebonding, smoothening)
        </h2>
        <YesNoButtons
          onYes={() => {
            update({ salon_treatments: true })
            setStep("salon_detail")
          }}
          onNo={() => {
            update({ salon_treatments: false })
            onAnswer({ ...data, salon_treatments: false })
          }}
        />
      </div>
    )
  }

  // Step: Salon detail
  if (step === "salon_detail") {
    return (
      <div className="flex flex-col gap-4 w-full">
        <p className="text-zinc-500 text-sm font-medium uppercase tracking-wide">
          Habits · 6 of 6
        </p>
        <h2 className="text-2xl font-bold text-zinc-800">
          Kaunsa treatment? Bol do ya type karo.
        </h2>
        <VoiceInput
          onTranscript={(text) =>
            update({ salon_treatment_detail: text })
          }
          placeholder="Voice se bolo"
        />
        <textarea
          value={data.salon_treatment_detail ?? ""}
          onChange={(e) =>
            update({ salon_treatment_detail: e.target.value })
          }
          placeholder="e.g. Keratin treatment, 3 months ago"
          className="w-full border-2 border-zinc-200 rounded-2xl p-4 text-base resize-none h-24 focus:border-zinc-800 outline-none"
        />
        <button
          onClick={() => onAnswer(data)}
          className="w-full h-14 rounded-2xl bg-zinc-800 text-white text-lg font-medium"
        >
          Next →
        </button>
      </div>
    )
  }

  return null
}