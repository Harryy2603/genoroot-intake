import { FormData } from "./types"

// All question IDs in the app
export type QuestionId =
  | "q1" | "q2" | "q3" | "q4"        // Section A
  | "q5"                               // Section B start
  | "q_female_check"                   // Gender inference question — shown only if ambiguous
  | "q6" | "q7"                        // Female only
  | "q8" | "q9"                        // Section B end
  | "q10" | "q11"                      // Section C
  | "q12" | "q13" | "q14"             // Section D
  | "q15" | "q16"                      // Section E
  | "summary"                          // Final screen

export interface Question {
  id: QuestionId
  section: string
  hinglish: string          // Patient-facing text
  english: string           // For TTS (cleaner pronunciation)
  type: "number" | "single" | "multi" | "yesno" | "habits" | "products" | "procedures" | "voice" | "female_check" | "summary"
  options?: string[]
}

export const QUESTIONS: Question[] = [
  {
    id: "q1",
    section: "A",
    hinglish: "Aapko hair loss kab start hua tha?",
    english: "At what age did your hair loss begin?",
    type: "number",
  },
  {
    id: "q2",
    section: "A",
    hinglish: "Kitne time se hair loss ho raha hai?",
    english: "How long have you been experiencing hair loss?",
    type: "single",
    options: ["Less than 6 months", "6-12 months", "Over a year"],
  },
  {
    id: "q3",
    section: "A",
    hinglish: "Family mein kisi ko hair loss tha?",
    english: "Does anyone in your family have hair loss?",
    type: "multi",
    options: [
      "Father had hair loss",
      "Mother had hair loss",
      "Siblings with thinning or baldness",
      "No known family history",
    ],
  },
  {
    id: "q4",
    section: "A",
    hinglish: "Baal kahan se jaa rahe hain? Jo bhi sahi lage select karein.",
    english: "Where are you losing hair? Select all that apply.",
    type: "multi",
    options: [
      "Receding hairline",
      "Thinning at crown",
      "Widening part line",
      "Diffuse thinning",
      "Patchy loss",
      "Sudden excessive shedding",
    ],
  },
  {
    id: "q5",
    section: "B",
    hinglish: "Koi diagnosed condition hai? Jo bhi apply ho select karein.",
    english: "Do you have any diagnosed health conditions? Select all that apply.",
    type: "multi",
    options: [
      "PCOS/PCOD",
      "Thyroid disorder",
      "Diabetes",
      "Autoimmune disease",
      "Anemia",
      "None",
    ],
  },
  {
    id: "q_female_check",
    section: "B",
    hinglish: "Kya periods ya pregnancy se related questions aap par apply hote hain?",
    english: "Do questions about periods or pregnancy apply to you?",
    type: "female_check",
  },
  {
    id: "q6",
    section: "B",
    hinglish: "Aapka menstrual cycle kaisa hai?",
    english: "How would you describe your menstrual cycle?",
    type: "single",
    options: ["Regular", "Irregular", "Menopausal", "Not applicable"],
  },
  {
    id: "q7",
    section: "B",
    hinglish: "Pregnancy se related kuch hai?",
    english: "Is your hair loss related to pregnancy?",
    type: "single",
    options: ["Currently pregnant", "Postpartum <1 year", "Not applicable"],
  },
  {
    id: "q8",
    section: "B",
    hinglish: "Adulthood mein acne ya oily skin ki problem hai?",
    english: "Do you have acne or oily skin as an adult?",
    type: "yesno",
  },
  {
    id: "q9",
    section: "B",
    hinglish: "Body ya face par extra baal grow ho rahe hain?",
    english: "Do you have excess body or facial hair growth?",
    type: "yesno",
  },
  {
    id: "q10",
    section: "C",
    hinglish: "Last 6 months mein kuch hua? Jo bhi sahi ho select karein.",
    english: "Did any of these happen in the past 6 months? Select all that apply.",
    type: "multi",
    options: [
      "Crash dieting or major weight loss",
      "High stress or emotional trauma",
      "Fever with illness (COVID, Dengue, Typhoid)",
      "Recent surgery",
      "Change in location/water/air quality",
    ],
  },
  {
    id: "q11",
    section: "C",
    hinglish: "Aapki daily habits ke baare mein kuch poochna hai.",
    english: "A few questions about your daily habits.",
    type: "habits",
  },
  {
    id: "q12",
    section: "D",
    hinglish: "Kaunse hair products use kiye hain?",
    english: "Which hair products have you used?",
    type: "products",
  },
  {
    id: "q13",
    section: "D",
    hinglish: "Koi clinic treatment karaya hai?",
    english: "Have you had any in-clinic hair treatments?",
    type: "procedures",
  },
  {
    id: "q14",
    section: "D",
    hinglish: "Kisi bhi treatment se koi bura reaction hua ya result nahi aaya?",
    english: "Have you had any side effects or poor response to past treatments?",
    type: "yesno",
  },
  {
    id: "q15",
    section: "E",
    hinglish: "Sample collection ke liye aap kya prefer karenge?",
    english: "What sample type do you prefer for genetic analysis?",
    type: "single",
    options: ["Saliva", "Blood", "Either"],
  },
  {
    id: "q16",
    section: "E",
    hinglish: "Kya aap sample collection aur genetic analysis ke liye consent dete hain?",
    english: "Do you consent to sample collection and genetic analysis?",
    type: "yesno",
  },
]

export function inferGender(formData: FormData): boolean | null {
  const conditions = formData.diagnosed_conditions
  if (conditions.includes("PCOS/PCOD")) return true
  return null // ambiguous — need to ask
}

export function getNextQuestion(
  currentId: QuestionId,
  formData: FormData
): QuestionId {
  switch (currentId) {
    case "q1": return "q2"
    case "q2": return "q3"
    case "q3": return "q4"
    case "q4": return "q5"

    case "q5": {
      const inferred = inferGender(formData)
      if (inferred === true) {
        return "q6"
      }
      if (inferred === null && !formData._askedFemaleQuestion) {
        return "q_female_check"
      }
      return "q8"
    }

    case "q_female_check": {
      if (formData._isFemaleConfirmed === true) return "q6"
      return "q8"
    }

    case "q6": return "q7"
    case "q7": return "q8"
    case "q8": return "q9"
    case "q9": return "q10"
    case "q10": return "q11"
    case "q11": return "q12"
    case "q12": return "q13"
    case "q13": return "q14"
    case "q14": return "q15"
    case "q15": return "q16"
    case "q16": return "summary"
    default: return "summary"
  }
}

const QUESTION_ORDER: QuestionId[] = [
  "q1", "q2", "q3", "q4", "q5",
  "q_female_check", "q6", "q7",
  "q8", "q9", "q10", "q11",
  "q12", "q13", "q14", "q15", "q16",
  "summary"
]

export function getProgress(currentId: QuestionId): number {
  const index = QUESTION_ORDER.indexOf(currentId)
  if (index === -1) return 0
  return Math.round((index / (QUESTION_ORDER.length - 1)) * 100)
}

export const SECTION_LABELS: Record<string, string> = {
  A: "Hair Loss History",
  B: "Health & Hormones",
  C: "Lifestyle",
  D: "Treatments",
  E: "Sample & Consent",
}