"use client"
import { useState } from "react"
import { HabitData, SmokingSeverity, WashFrequency } from "@/lib/types"
import VoiceInput from "./VoiceInput"
import { Cigarette, Wine, Droplets, ShowerHead, Scissors, Sparkles } from "lucide-react"

interface Props {
  onAnswer: (habits: HabitData) => void
  defaultValue?: HabitData
}

export default function HabitsFlow({ onAnswer, defaultValue }: Props) {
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
    if (typeof window !== "undefined" && window.navigator?.vibrate) {
      window.navigator.vibrate(30)
    }
    setData((prev) => ({ ...prev, ...partial }))
  }

  // Helper for rendering snappy Yes/No inline toggles
  function InlineToggle({ label, icon, value, onChange, subtitle }: any) {
    return (
      <div className={`p-4 rounded-2xl border-2 transition-colors ${value ? "border-zinc-800 bg-zinc-50" : "border-zinc-100 bg-white"}`}>
        <div className="flex justify-between items-center cursor-pointer" onClick={() => onChange(!value)}>
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-xl ${value ? "bg-zinc-800 text-white" : "bg-zinc-100 text-zinc-500"}`}>
              {icon}
            </div>
            <div>
              <p className="font-semibold text-zinc-800">{label}</p>
              {subtitle && <p className="text-xs text-zinc-500">{subtitle}</p>}
            </div>
          </div>
          <div className={`w-12 h-6 rounded-full p-1 transition-colors ${value ? "bg-zinc-800" : "bg-zinc-200"}`}>
            <div className={`w-4 h-4 rounded-full bg-white transition-transform ${value ? "translate-x-6" : "translate-x-0"}`} />
          </div>
        </div>
      </div>
    )
  }

  const isValid = data.hair_wash_frequency !== null // Wash frequency is the only strictly required non-boolean

  return (
    <div className="flex flex-col gap-4 w-full pb-20 animate-in fade-in duration-300">
      
      {/* 1. Wash Frequency (Required Selection) */}
      <div className="p-4 rounded-2xl border-2 border-zinc-100 bg-white">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-xl bg-zinc-100 text-zinc-500"><ShowerHead size={20}/></div>
          <p className="font-semibold text-zinc-800">Baal kitni baar dhote hain?</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {(["Daily", "Alternate Days", "Weekly"] as WashFrequency[]).map((opt) => (
            <button
              key={opt}
              onClick={() => update({ hair_wash_frequency: opt })}
              className={`px-4 py-2 rounded-xl text-sm font-medium border-2 transition-all active:scale-95 ${
                data.hair_wash_frequency === opt ? "border-zinc-800 bg-zinc-800 text-white" : "border-zinc-100 hover:border-zinc-300 text-zinc-600"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Hard Water */}
      <InlineToggle 
        label="Hard Water (Khara pani)" 
        subtitle="Borewell ya tanker water"
        icon={<Droplets size={20}/>} 
        value={data.hard_water} 
        onChange={(val: boolean) => update({ hard_water: val })} 
      />

      {/* 3. Smoking */}
      <div className="flex flex-col gap-2">
        <InlineToggle 
          label="Smoking" 
          icon={<Cigarette size={20}/>} 
          value={data.smoking} 
          onChange={(val: boolean) => update({ smoking: val, smoking_severity: undefined })} 
        />
        {data.smoking && (
          <div className="ml-4 pl-4 border-l-2 border-zinc-200 py-2 flex flex-col gap-2 animate-in slide-in-from-top-2 duration-200">
            <p className="text-sm font-medium text-zinc-600">Din mein kitne?</p>
            <div className="flex flex-wrap gap-2">
              {(["Mild <5/day", "Moderate 5-10/day", "Severe >10/day"] as SmokingSeverity[]).map((opt) => (
                <button
                  key={opt}
                  onClick={() => update({ smoking_severity: opt })}
                  className={`px-3 py-2 rounded-xl text-sm font-medium border-2 transition-all ${
                    data.smoking_severity === opt ? "border-zinc-800 bg-zinc-100 text-zinc-900" : "border-zinc-100 text-zinc-600"
                  }`}
                >
                  {opt.split(" ")[0]}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 4. Alcohol */}
      <InlineToggle 
        label="Alcohol" 
        icon={<Wine size={20}/>} 
        value={data.alcohol} 
        onChange={(val: boolean) => update({ alcohol: val })} 
      />

      {/* 5. Heating Tools */}
      <InlineToggle 
        label="Heating / Styling Tools" 
        subtitle="Dryer, straightener, etc."
        icon={<Scissors size={20}/>} 
        value={data.heating_tools_styling_chemicals} 
        onChange={(val: boolean) => update({ heating_tools_styling_chemicals: val })} 
      />

      {/* 6. Salon Treatments */}
      <div className="flex flex-col gap-2">
        <InlineToggle 
          label="Salon Treatments" 
          subtitle="Keratin, smoothening, etc."
          icon={<Sparkles size={20}/>} 
          value={data.salon_treatments} 
          onChange={(val: boolean) => update({ salon_treatments: val, salon_treatment_detail: undefined })} 
        />
        {data.salon_treatments && (
          <div className="ml-4 pl-4 border-l-2 border-zinc-200 py-2 flex flex-col gap-3 animate-in slide-in-from-top-2 duration-200">
            <VoiceInput
              onTranscript={(text) => update({ salon_treatment_detail: text })}
              placeholder="Kaunsa treatment?"
            />
            <textarea
              value={data.salon_treatment_detail ?? ""}
              onChange={(e) => update({ salon_treatment_detail: e.target.value })}
              placeholder="e.g. Keratin treatment, 3 months ago"
              className="w-full border-2 border-zinc-200 rounded-2xl p-3 text-sm resize-none h-20 focus:border-zinc-800 outline-none"
            />
          </div>
        )}
      </div>

      {/* Sticky Bottom Action */}
      <div className="fixed bottom-0 left-0 w-full p-4 bg-gradient-to-t from-white via-white to-transparent">
        <button
          onClick={() => isValid && onAnswer(data)}
          disabled={!isValid}
          className="w-full max-w-lg mx-auto block h-14 rounded-2xl bg-zinc-900 text-white text-lg font-medium active:scale-95 transition-all shadow-xl disabled:opacity-30"
        >
          Confirm Habits →
        </button>
      </div>

    </div>
  )
}