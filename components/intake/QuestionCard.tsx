"use client";
import { useEffect, useState } from "react";
import { Progress } from "@/components/ui/progress";
import { Volume2, VolumeX } from "lucide-react";
import { speak, stop, isSpeaking } from "@/lib/tts";
import { SECTION_LABELS } from "@/lib/questions";

interface Props {
  section: string;
  progress: number;
  ttsText: string;
  children: React.ReactNode;
  onBack?: () => void;
}

export default function QuestionCard({
  section,
  progress,
  ttsText,
  children,
  onBack,
}: Props) {
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    stop();
    setSpeaking(false);
  }, [ttsText]);

  function handleListen() {
    if (speaking) {
      stop();
      setSpeaking(false);
    } else {
      speak(ttsText);
      setSpeaking(true);
      const interval = setInterval(() => {
        if (!isSpeaking()) {
          setSpeaking(false);
          clearInterval(interval);
        }
      }, 500);
    }
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="sticky top-0 bg-white z-10 px-5 pt-5 pb-3 flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Back button here so it doesn't animate with question */}
            {onBack && (
              <button
                onClick={onBack}
                className="text-zinc-400 text-sm hover:text-zinc-600 transition-colors"
              >
                ←
              </button>
            )}
            <span className="text-xs font-medium text-zinc-400 uppercase tracking-widest">
              {SECTION_LABELS[section] ?? ""}
            </span>
          </div>
          <button
            onClick={handleListen}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all
              ${
                speaking
                  ? "border-zinc-800 bg-zinc-800 text-white"
                  : "border-zinc-200 text-zinc-500 hover:border-zinc-400"
              }`}
          >
            {speaking ? <VolumeX size={12} /> : <Volume2 size={12} />}
            {speaking ? "Stop" : "Listen"}
          </button>
        </div>
        <Progress
          value={progress}
          className="h-1.5 bg-zinc-100 [&>div]:bg-zinc-800 [&>div]:transition-all [&>div]:duration-500"
        />
      </div>

      <div className="flex-1 flex flex-col justify-center px-5 py-8 max-w-lg mx-auto w-full">
        {children}
      </div>
    </div>
  );
}
