"use client";
import { useEffect, useState } from "react";
import { FormData } from "@/lib/types";
import { generateDoctorSummary } from "@/lib/claude"; // Assuming this is now Groq under the hood based on your API
import { CheckCircle2, Copy, Check, Sparkles } from "lucide-react";

interface Props {
  formData: FormData;
  onBack: () => void;
}

function getCleanOutput(formData: FormData) {
  const { _isFemaleConfirmed, _askedFemaleQuestion, ...cleanData } =
    formData as any;
  return cleanData;
}

export default function DoctorSummary({ formData, onBack }: Props) {
  const [summary, setSummary] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  const cleanOutput = getCleanOutput(formData);

  useEffect(() => {
    generateDoctorSummary(formData)
      .then(setSummary)
      .finally(() => setLoading(false));
  }, [formData]);

  function handleCopy() {
    navigator.clipboard.writeText(JSON.stringify(cleanOutput, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col font-sans animate-in fade-in duration-500">
      
      {/* Header - The Celebration */}
      <div className="bg-white border-b border-zinc-200 px-5 pt-12 pb-8 flex flex-col items-center text-center">
        <div className="max-w-2xl mx-auto w-full flex flex-col items-center gap-4">
          <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-2 animate-in zoom-in duration-500">
            <CheckCircle2 size={32} strokeWidth={2.5} />
          </div>
          <h1 className="text-3xl font-bold text-zinc-900 tracking-tight">
            Intake Complete
          </h1>
          <p className="text-zinc-500 text-base max-w-md">
            The patient experienced a seamless, zero-friction flow. Here is the output for the clinic's systems and the consulting doctor.
          </p>
        </div>
      </div>

      {/* Split Dashboard - Adapts from stacked (mobile) to side-by-side (desktop) */}
      <div className="flex-1 w-full max-w-6xl mx-auto p-5 py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-start">
          
          {/* LEFT SIDE: The Human View (AI Summary) */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <Sparkles size={18} className="text-zinc-400" />
              <h2 className="text-sm font-bold text-zinc-400 uppercase tracking-widest">
                Clinical Brief (For Doctor)
              </h2>
            </div>
            
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-zinc-200 min-h-[250px]">
              {loading ? (
                <div className="flex flex-col gap-3 animate-pulse">
                  <div className="h-4 bg-zinc-100 rounded-full w-full" />
                  <div className="h-4 bg-zinc-100 rounded-full w-11/12" />
                  <div className="h-4 bg-zinc-100 rounded-full w-4/5" />
                  <div className="h-4 bg-zinc-100 rounded-full w-full mt-4" />
                  <div className="h-4 bg-zinc-100 rounded-full w-3/4" />
                </div>
              ) : (
                <p className="text-zinc-700 text-base leading-relaxed whitespace-pre-wrap">
                  {summary}
                </p>
              )}
            </div>
          </div>

          {/* RIGHT SIDE: The Machine View (Structured JSON) */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-zinc-400 uppercase tracking-widest">
                  Structured Payload (For DB)
                </span>
              </div>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-900 transition-colors bg-zinc-200/50 hover:bg-zinc-200 px-3 py-1.5 rounded-full"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? "Copied" : "Copy JSON"}
              </button>
            </div>

            <div className="bg-[#0D0D0D] rounded-3xl p-6 shadow-xl overflow-hidden relative group border border-zinc-800">
              {/* Fake window controls for aesthetic */}
              <div className="flex gap-1.5 mb-4 opacity-50">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
              </div>
              
              <div className="overflow-x-auto overflow-y-auto max-h-[600px] custom-scrollbar">
                <pre className="text-[13px] leading-relaxed text-zinc-300 font-mono">
                  <code dangerouslySetInnerHTML={{
                    __html: JSON.stringify(cleanOutput, null, 2)
                      .replace(/"(.*?)":/g, '<span class="text-blue-300">"$1"</span>:') // Keys
                      .replace(/: (true|false)/g, ': <span class="text-amber-300">$1</span>') // Booleans
                      .replace(/: (".*?")/g, ': <span class="text-green-300">$1</span>') // Strings
                      .replace(/: (null)/g, ': <span class="text-zinc-500">$1</span>') // Nulls
                      .replace(/: (\d+)/g, ': <span class="text-purple-300">$1</span>') // Numbers
                  }} />
                </pre>
              </div>
            </div>
          </div>

        </div>

        {/* Start Over Button (Dev convenience) */}
        <div className="mt-12 flex justify-center">
          <button
            onClick={onBack}
            className="text-zinc-400 text-sm font-medium hover:text-zinc-800 transition-colors"
          >
            ← Reset Intake
          </button>
        </div>
      </div>
    </div>
  );
}