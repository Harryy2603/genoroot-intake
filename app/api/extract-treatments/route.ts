import { NextRequest, NextResponse } from "next/server"

const SCHEMA_PROMPT = `
You are a medical data extraction assistant. A patient at a hair clinic has described their past treatments.
Extract their statement into the following strict JSON format. 

If they did not mention a specific product or procedure, set its "used" or "done" value to false.
Do not invent information. If they mention using a product but don't specify duration or side effects, leave those as null.

{
  "products": {
    "medicated_shampoos": { "used": boolean, "duration": "<3mo" | "3-6mo" | ">6mo" | null, "helped": boolean | null, "side_effects": boolean | null },
    "hair_oils_serums": { "used": boolean, "duration": "<3mo" | "3-6mo" | ">6mo" | null, "helped": boolean | null, "side_effects": boolean | null },
    "topical_minoxidil": { "used": boolean, "duration": "<3mo" | "3-6mo" | ">6mo" | null, "helped": boolean | null, "side_effects": boolean | null },
    "oral_minoxidil": { "used": boolean, "duration": "<3mo" | "3-6mo" | ">6mo" | null, "helped": boolean | null, "side_effects": boolean | null },
    "supplements": { "used": boolean, "duration": "<3mo" | "3-6mo" | ">6mo" | null, "helped": boolean | null, "side_effects": boolean | null }
  },
  "procedures": {
    "prp_gfc_iprf": { "done": boolean, "sessions": "1-3" | "4-6" | ">6" | null, "helped": boolean | null },
    "stem_cells_exosomes": { "done": boolean, "sessions": "1-3" | "4-6" | ">6" | null, "helped": boolean | null },
    "hair_transplant": { "done": boolean, "sessions": "1-3" | "4-6" | ">6" | null, "helped": boolean | null },
    "other": { "done": boolean, "sessions": "1-3" | "4-6" | ">6" | null, "helped": boolean | null }
  }
}

Respond ONLY with valid JSON. No markdown formatting, no explanations.
`

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const audioFile = formData.get("audio") as Blob | null
    const textFallback = formData.get("text") as string | null

    let transcript = textFallback || ""

    if (audioFile) {
      const whisperForm = new FormData()
      whisperForm.append("file", audioFile, "audio.webm")
      whisperForm.append("model", "whisper-large-v3")

      const whisperRes = await fetch("https://api.groq.com/openai/v1/audio/transcriptions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.ANTHROPIC_API_KEY}`,
        },
        body: whisperForm,
      })

      if (!whisperRes.ok) throw new Error("Transcription failed")
      const whisperData = await whisperRes.json()
      transcript = whisperData.text
    }

    if (!transcript) {
      return NextResponse.json({ error: "No input provided" }, { status: 400 })
    }

    const llmRes = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.ANTHROPIC_API_KEY}`,
      },
      body: JSON.stringify({
        model: "llama-3.1-70b-versatile", 
        temperature: 0,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: SCHEMA_PROMPT },
          { role: "user", content: `Patient statement: "${transcript}"` }
        ],
      }),
    })

    if (!llmRes.ok) throw new Error("LLM Extraction failed")
    const llmData = await llmRes.json()
    const extractedData = JSON.parse(llmData.choices[0].message.content)

    return NextResponse.json({ data: extractedData, transcript })
  } catch (error) {
    console.error("API error:", error)
    return NextResponse.json({ error: "Processing failed" }, { status: 500 })
  }
}