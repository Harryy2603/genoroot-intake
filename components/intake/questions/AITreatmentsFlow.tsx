"use client"
import { useState, useRef } from "react"
import { Mic, Square, Loader2 } from "lucide-react"

interface Props {
  onAnswer: (products: any, procedures: any) => void
}

export default function AITreatmentsFlow({ onAnswer }: Props) {
  const [status, setStatus] = useState<"idle" | "recording" | "processing">("idle")
  const [textFallback, setTextFallback] = useState("")
  const mediaRecorder = useRef<MediaRecorder | null>(null)
  const audioChunks = useRef<BlobPart[]>([])

  async function startRecording() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const recorder = new MediaRecorder(stream)
      
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) audioChunks.current.push(e.data)
      }
      
      recorder.onstop = async () => {
        setStatus("processing")
        const audioBlob = new Blob(audioChunks.current, { type: "audio/webm" })
        await processData(audioBlob, null)
        stream.getTracks().forEach(track => track.stop()) // Clean up mic
      }

      audioChunks.current = []
      recorder.start()
      mediaRecorder.current = recorder
      setStatus("recording")
      
      if (typeof window !== "undefined" && window.navigator?.vibrate) window.navigator.vibrate(50)
    } catch (err) {
      console.error("Mic access denied", err)
      alert("Microphone access is required for this feature. Please type your answer instead.")
    }
  }

  function stopRecording() {
    if (mediaRecorder.current && status === "recording") {
      mediaRecorder.current.stop()
      if (typeof window !== "undefined" && window.navigator?.vibrate) window.navigator.vibrate(50)
    }
  }

  async function handleTextSubmit() {
    if (!textFallback.trim()) return
    setStatus("processing")
    await processData(null, textFallback)
  }

  async function processData(audioBlob: Blob | null, text: string | null) {
    try {
      const formData = new FormData()
      if (audioBlob) formData.append("audio", audioBlob)
      if (text) formData.append("text", text)

      const res = await fetch("/api/extract-treatments", {
        method: "POST",
        body: formData,
      })

      if (!res.ok) throw new Error("API failed")
      
      const { data } = await res.json()
      
      // Auto-advance with the extracted JSON
      onAnswer(data.products, data.procedures)

    } catch (err) {
      console.error(err)
      alert("Something went wrong processing your answer. Please try again.")
      setStatus("idle")
    }
  }

  if (status === "processing") {
    return (
      <div className="flex flex-col items-center justify-center py-12 gap-6 animate-in fade-in zoom-in duration-300">
        <div className="w-16 h-16 bg-zinc-100 rounded-full flex items-center justify-center animate-pulse">
          <Loader2 className="w-8 h-8 text-zinc-800 animate-spin" />
        </div>
        <div className="text-center">
          <h3 className="text-lg font-bold text-zinc-800">AI is mapping your treatments...</h3>
          <p className="text-sm text-zinc-400 mt-1">Extracting products, procedures, and durations.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-8 w-full animate-in fade-in slide-in-from-bottom-4 duration-300">
      
      {/* Primary Voice Action */}
      <div className="flex flex-col items-center gap-4 bg-zinc-50 p-6 rounded-3xl border-2 border-zinc-100">
        <p className="text-sm font-medium text-zinc-500 text-center">Tap to speak</p>
        <button
          onClick={status === "recording" ? stopRecording : startRecording}
          className={`w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg
            ${status === "recording" 
              ? "bg-red-500 text-white scale-110 shadow-red-200 animate-pulse" 
              : "bg-zinc-900 text-white hover:bg-zinc-800 hover:scale-105 active:scale-95"
            }`}
        >
          {status === "recording" ? <Square fill="currentColor" size={32} /> : <Mic size={36} />}
        </button>
        <p className={`text-sm font-medium h-5 transition-opacity ${status === "recording" ? "text-red-500 opacity-100" : "opacity-0"}`}>
          Listening... Tap square to stop.
        </p>
      </div>

      <div className="flex items-center gap-4 w-full opacity-60">
        <div className="flex-1 h-px bg-zinc-200"></div>
        <span className="text-xs font-medium text-zinc-400 uppercase tracking-widest">OR TYPE IT</span>
        <div className="flex-1 h-px bg-zinc-200"></div>
      </div>

      {/* Fallback Text Action */}
      <div className="flex flex-col gap-3">
        <textarea
          value={textFallback}
          onChange={(e) => setTextFallback(e.target.value)}
          placeholder="e.g. I used Minoxidil for 4 months but it didn't help. Had 2 PRP sessions."
          className="w-full border-2 border-zinc-200 rounded-2xl p-4 text-sm resize-none h-28 focus:border-zinc-800 outline-none transition-colors"
        />
        <button
          onClick={handleTextSubmit}
          disabled={!textFallback.trim()}
          className="w-full h-14 rounded-2xl bg-zinc-800 text-white text-lg font-medium disabled:opacity-30 active:scale-95 transition-all"
        >
          Submit Text →
        </button>
      </div>

    </div>
  )
}