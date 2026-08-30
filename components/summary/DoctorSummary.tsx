"use client"
import { useEffect, useState } from "react"
import { FormData } from "@/lib/types"
import { generateDoctorSummary } from "@/lib/claude"

interface Props {
  formData: FormData
  onBack: () => void
}

function getCleanOutput(formData: FormData) {
  const {
    _isFemaleConfirmed,
    _askedFemaleQuestion,
    ...cleanData
  } = formData as any
  return cleanData
}

export default function DoctorSummary({ formData, onBack }: Props) {
  const [summary, setSummary] = useState<string>("")
  const [loading, setLoading] = useState(true)
  const [showRaw, setShowRaw] = useState(false)
  const [copied, setCopied] = useState(false)

  const cleanOutput = getCleanOutput(formData)

  useEffect(() => {
    generateDoctorSummary(formData)
      .then(setSummary)
      .finally(() => setLoading(false))
  }, [])

  function handleCopy() {
    navigator.clipboard.writeText(JSON.stringify(cleanOutput, null, 2))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="px-5 pt-8 pb-4 border-b border-zinc-100">
        <div className="max-w-lg mx-auto">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
              <span className="text-green-600 text-lg">✓</span>
            </div>
            <p className="text-sm font-medium text-green-600">
              Intake complete
            </p>
          </div>
          <h1 className="text-2xl font-bold text-zinc-800">
            Sab ho gaya!
          </h1>
          <p className="text-zinc-400 text-sm mt-1">
            Doctor ke paas aapki poori information ready hai.
          </p>
        </div>
      </div>

      {/* Doctor summary */}
      <div className="flex-1 px-5 py-6 max-w-lg mx-auto w-full flex flex-col gap-6">

        {/* AI Summary card */}
        <div className="bg-zinc-50 rounded-2xl p-5 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-zinc-400 uppercase tracking-widest">
              Doctor Brief
            </p>
            <span className="text-xs text-zinc-400">AI Generated</span>
          </div>
          {loading ? (
            <div className="flex flex-col gap-2 animate-pulse">
              <div className="h-4 bg-zinc-200 rounded w-full" />
              <div className="h-4 bg-zinc-200 rounded w-5/6" />
              <div className="h-4 bg-zinc-200 rounded w-4/6" />
            </div>
          ) : (
            <p className="text-zinc-700 text-sm leading-relaxed">
              {summary}
            </p>
          )}
        </div>

        {/* Structured data */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-zinc-400 uppercase tracking-widest">
              Structured Data
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setShowRaw(!showRaw)}
                className="text-xs text-zinc-500 hover:text-zinc-800 transition-colors"
              >
                {showRaw ? "Hide" : "Show"} JSON
              </button>
              <button
                onClick={handleCopy}
                className="text-xs text-zinc-500 hover:text-zinc-800 transition-colors"
              >
                {copied ? "Copied ✓" : "Copy"}
              </button>
            </div>
          </div>

          {showRaw && (
            <pre className="bg-zinc-950 text-green-400 rounded-2xl p-4 text-xs overflow-x-auto leading-relaxed">
              {JSON.stringify(cleanOutput, null, 2)}
            </pre>
          )}

          {/* Human readable summary cards */}
          {!showRaw && (
            <div className="flex flex-col gap-2">
              {[
                {
                  label: "Hair Loss Started",
                  value: formData.age_hair_loss_began
                    ? `Age ${formData.age_hair_loss_began}`
                    : "—",
                },
                {
                  label: "Duration",
                  value: formData.duration ?? "—",
                },
                {
                  label: "Pattern",
                  value: formData.pattern.length
                    ? formData.pattern.join(", ")
                    : "—",
                },
                {
                  label: "Family History",
                  value: formData.family_history.length
                    ? formData.family_history.join(", ")
                    : "—",
                },
                {
                  label: "Conditions",
                  value: formData.diagnosed_conditions.length
                    ? formData.diagnosed_conditions.join(", ")
                    : "—",
                },
                {
                  label: "Sample Preference",
                  value: formData.sample_type ?? "—",
                },
                {
                  label: "Consent",
                  value: formData.consent ? "Given ✓" : "Not given ✗",
                },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className="flex justify-between items-start py-2 border-b border-zinc-100 last:border-0"
                >
                  <span className="text-xs text-zinc-400 w-2/5">{label}</span>
                  <span className="text-xs text-zinc-700 font-medium w-3/5 text-right">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Back button — only for testing */}
        <button
          onClick={onBack}
          className="text-zinc-300 text-xs text-center hover:text-zinc-500 transition-colors mt-4"
        >
          ← Start over
        </button>
      </div>
    </div>
  )
}