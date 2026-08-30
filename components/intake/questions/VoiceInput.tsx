"use client"
import { useState, useRef } from "react"
import { Mic, MicOff } from "lucide-react"

interface Props {
  onTranscript: (text: string) => void
  placeholder?: string
}

export default function VoiceInput({ onTranscript, placeholder }: Props) {
  const [listening, setListening] = useState(false)
  const [supported] = useState(() =>
    typeof window !== "undefined" && "webkitSpeechRecognition" in window
  )
  const recognitionRef = useRef<any>(null)

  function startListening() {
    if (!supported) return
    const SpeechRecognition = (window as any).webkitSpeechRecognition
    const recognition = new SpeechRecognition()
    recognition.lang = "en-IN"
    recognition.continuous = false
    recognition.interimResults = false

    recognition.onresult = (e: any) => {
      const transcript = e.results[0][0].transcript
      onTranscript(transcript)
      setListening(false)
    }
    recognition.onerror = () => setListening(false)
    recognition.onend = () => setListening(false)

    recognitionRef.current = recognition
    recognition.start()
    setListening(true)
  }

  function stopListening() {
    recognitionRef.current?.stop()
    setListening(false)
  }

  if (!supported) return null

  return (
    <button
      onClick={listening ? stopListening : startListening}
      className={`flex items-center gap-2 px-4 py-3 rounded-2xl border-2 text-sm font-medium transition-all
        ${listening
          ? "border-red-400 bg-red-50 text-red-600 animate-pulse"
          : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400"
        }`}
    >
      {listening ? <MicOff size={16} /> : <Mic size={16} />}
      {listening ? "Sunna band karo" : placeholder ?? "Voice se bolo"}
    </button>
  )
}