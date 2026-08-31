export interface EmpathyMessage {
  condition: (answer: any) => boolean
  message: string
}

export const EMPATHY_MAP: Record<string, EmpathyMessage> = {
  q10: {
    condition: (vals: string[]) =>
      vals.includes("High stress or emotional trauma"),
    message:
      "Stress baalon ko deeply affect karta hai. Doctor ko yeh jaanna bahut helpful hoga.",
  },
  q5_pcos: {
    condition: (vals: string[]) => vals.includes("PCOS/PCOD"),
    message:
      "PCOS aur hair loss ka connection common hai — aap akele nahi hain.",
  },
  q5_thyroid: {
    condition: (vals: string[]) => vals.includes("Thyroid disorder"),
    message: "Thyroid hair loss ka ek common cause hai. Doctor sahi treatment suggest karenge.",
  },
  q16: {
    condition: (val: boolean) => val === true,
    message: "Thank you for trusting us. Aapka data secure hai.",
  },
}

export function getEmpathyMessage(
  questionId: string,
  answer: any
): string | null {
  // Q5 has multiple sub-conditions
  if (questionId === "q5") {
    if (EMPATHY_MAP.q5_pcos.condition(answer)) {
      return EMPATHY_MAP.q5_pcos.message
    }
    if (EMPATHY_MAP.q5_thyroid.condition(answer)) {
      return EMPATHY_MAP.q5_thyroid.message
    }
    return null
  }

  const entry = EMPATHY_MAP[questionId]
  if (!entry) return null
  return entry.condition(answer) ? entry.message : null
}