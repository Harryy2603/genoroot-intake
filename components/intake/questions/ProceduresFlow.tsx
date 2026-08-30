"use client"
import { useState } from "react"
import { ProcedureEntry, SessionCount } from "@/lib/types"

interface ProcedureData {
  prp_gfc_iprf: ProcedureEntry
  stem_cells_exosomes: ProcedureEntry
  hair_transplant: ProcedureEntry
  other: ProcedureEntry
}

interface Props {
  onAnswer: (procedures: ProcedureData) => void
  defaultValue?: ProcedureData
}

const PROCEDURES = [
  { key: "prp_gfc_iprf", label: "PRP, GFC ya iPRF" },
  { key: "stem_cells_exosomes", label: "Stem Cells ya Exosomes" },
  { key: "hair_transplant", label: "Hair Transplant" },
  { key: "other", label: "Koi aur treatment" },
] as const

type ProcedureKey = typeof PROCEDURES[number]["key"]

const SESSIONS: SessionCount[] = ["1-3", "4-6", ">6"]
const SESSION_LABELS: Record<SessionCount, string> = {
  "1-3": "1 se 3 sessions",
  "4-6": "4 se 6 sessions",
  ">6": "6 se zyada sessions",
}

export default function ProceduresFlow({ onAnswer, defaultValue }: Props) {
  const [procedureIndex, setProcedureIndex] = useState(0)
  const [subStep, setSubStep] = useState<"done" | "sessions" | "helped">("done")
  const [data, setData] = useState<ProcedureData>(
    defaultValue ?? {
      prp_gfc_iprf: { done: false },
      stem_cells_exosomes: { done: false },
      hair_transplant: { done: false },
      other: { done: false },
    }
  )

  const current = PROCEDURES[procedureIndex]

  function updateProcedure(partial: Partial<ProcedureEntry>) {
    setData((prev) => ({
      ...prev,
      [current.key]: { ...prev[current.key], ...partial },
    }))
  }

  function nextProcedure() {
    if (procedureIndex < PROCEDURES.length - 1) {
      setProcedureIndex((i) => i + 1)
      setSubStep("done")
    } else {
      onAnswer(data)
    }
  }

  function YesNoButtons({ onYes, onNo }: { onYes: () => void; onNo: () => void }) {
    return (
      <div className="flex gap-4 w-full">
        <button onClick={onYes} className="flex-1 h-20 rounded-2xl text-xl font-bold border-2 border-zinc-200 bg-white text-zinc-700 hover:border-zinc-800 active:scale-95 transition-all">
          Haan ✓
        </button>
        <button onClick={onNo} className="flex-1 h-20 rounded-2xl text-xl font-bold border-2 border-zinc-200 bg-white text-zinc-700 hover:border-zinc-800 active:scale-95 transition-all">
          Nahi ✗
        </button>
      </div>
    )
  }

  const progress = `${procedureIndex + 1} of ${PROCEDURES.length}`

  if (subStep === "done") {
    return (
      <div className="flex flex-col gap-6 w-full">
        <p className="text-zinc-500 text-sm font-medium uppercase tracking-wide">
          Clinic Treatments · {progress}
        </p>
        <h2 className="text-2xl font-bold text-zinc-800">
          {current.label} treatment karaya hai?
        </h2>
        <YesNoButtons
          onYes={() => {
            updateProcedure({ done: true })
            setSubStep("sessions")
          }}
          onNo={() => {
            updateProcedure({ done: false })
            nextProcedure()
          }}
        />
      </div>
    )
  }

  if (subStep === "sessions") {
    return (
      <div className="flex flex-col gap-6 w-full">
        <p className="text-zinc-500 text-sm font-medium uppercase tracking-wide">
          Clinic Treatments · {progress}
        </p>
        <h2 className="text-2xl font-bold text-zinc-800">
          Kitne sessions hue?
        </h2>
        <div className="flex flex-col gap-3">
          {SESSIONS.map((s) => (
            <button
              key={s}
              onClick={() => {
                updateProcedure({ sessions: s })
                setSubStep("helped")
              }}
              className="w-full min-h-[56px] px-5 py-3 rounded-2xl text-left text-base font-medium border-2 border-zinc-200 bg-white text-zinc-800 hover:border-zinc-800 active:scale-95 transition-all"
            >
              {SESSION_LABELS[s]}
            </button>
          ))}
        </div>
      </div>
    )
  }

  if (subStep === "helped") {
    return (
      <div className="flex flex-col gap-6 w-full">
        <p className="text-zinc-500 text-sm font-medium uppercase tracking-wide">
          Clinic Treatments · {progress}
        </p>
        <h2 className="text-2xl font-bold text-zinc-800">
          Kya farak pada treatment se?
        </h2>
        <YesNoButtons
          onYes={() => {
            updateProcedure({ helped: true })
            nextProcedure()
          }}
          onNo={() => {
            updateProcedure({ helped: false })
            nextProcedure()
          }}
        />
      </div>
    )
  }

  return null
}