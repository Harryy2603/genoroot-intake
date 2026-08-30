
let currentUtterance: SpeechSynthesisUtterance | null = null

export function speak(text: string): void {
  if (typeof window === "undefined") return
  if (!("speechSynthesis" in window)) return

  stop()

  currentUtterance = new SpeechSynthesisUtterance(text)
  currentUtterance.lang = "en-IN" // Indian English accent
  currentUtterance.rate = 0.9     
  currentUtterance.pitch = 1

  window.speechSynthesis.speak(currentUtterance)
}

export function stop(): void {
  if (typeof window === "undefined") return
  if (!("speechSynthesis" in window)) return
  window.speechSynthesis.cancel()
  currentUtterance = null
}

export function isSpeaking(): boolean {
  if (typeof window === "undefined") return false
  if (!("speechSynthesis" in window)) return false
  return window.speechSynthesis.speaking
}