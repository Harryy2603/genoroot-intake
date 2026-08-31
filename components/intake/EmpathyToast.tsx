"use client"
import { useEffect, useState } from "react"

interface Props {
  message: string
  onDone: () => void
}

export default function EmpathyToast({ message, onDone }: Props) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    // Show for 2 seconds then auto-advance
    const timer = setTimeout(() => {
      setVisible(false)
      setTimeout(onDone, 300) // wait for fade out
    }, 2000)
    return () => clearTimeout(timer)
  }, [onDone])

  return (
    <div className={`min-h-screen bg-white flex flex-col items-center justify-center px-5 transition-opacity duration-300 ${visible ? "opacity-100" : "opacity-0"}`}>
      <div className="max-w-sm w-full flex flex-col items-center gap-6 text-center">
        <div className="w-16 h-16 rounded-full bg-zinc-50 flex items-center justify-center text-3xl">
          🌿
        </div>
        <p className="text-lg font-medium text-zinc-700 leading-relaxed">
          {message}
        </p>
        <p className="text-xs text-zinc-300">Continuing...</p>
      </div>
    </div>
  )
}