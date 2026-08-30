import { FormData } from "./types"

export async function generateDoctorSummary(formData: FormData): Promise<string> {
  const prompt = buildPrompt(formData)

  const response = await fetch("/api/summary", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt }),
  })

  if (!response.ok) {
    return "Summary generation failed. Please review the structured data below."
  }

  const data = await response.json()
  return data.summary
}

function buildPrompt(formData: FormData): string {
  return `You are a medical scribe at a hair and scalp clinic. Based on this patient intake data, write a concise 3-4 sentence clinical summary for the doctor. Be factual, use medical terminology appropriately, and highlight the most clinically relevant findings. Do not include any information not present in the data.

Patient Data:
${JSON.stringify(formData, null, 2)}

Write only the clinical summary paragraph. No headers, no bullet points.`
}