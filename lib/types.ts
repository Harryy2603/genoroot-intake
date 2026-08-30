export type Duration = "Less than 6 months" | "6-12 months" | "Over a year"
export type FamilyHistory = "Father had hair loss" | "Mother had hair loss" | "Siblings with thinning or baldness" | "No known family history"
export type Pattern = "Receding hairline" | "Thinning at crown" | "Widening part line" | "Diffuse thinning" | "Patchy loss" | "Sudden excessive shedding"
export type Condition = "PCOS/PCOD" | "Thyroid disorder" | "Diabetes" | "Autoimmune disease" | "Anemia" | "None"
export type MenstrualCycle = "Regular" | "Irregular" | "Menopausal" | "Not applicable"
export type PregnancyStatus = "Currently pregnant" | "Postpartum <1 year" | "Not applicable"
export type Trigger = "Crash dieting or major weight loss" | "High stress or emotional trauma" | "Fever with illness (COVID, Dengue, Typhoid)" | "Recent surgery" | "Change in location/water/air quality"
export type SmokingSeverity = "Mild <5/day" | "Moderate 5-10/day" | "Severe >10/day"
export type WashFrequency = "Daily" | "Alternate Days" | "Weekly"
export type ProductDuration = "<3mo" | "3-6mo" | ">6mo"
export type SessionCount = "1-3" | "4-6" | ">6"
export type SampleType = "Saliva" | "Blood" | "Either"

export interface HabitData {
  smoking: boolean
  smoking_severity?: SmokingSeverity
  alcohol: boolean
  hard_water: boolean
  hair_wash_frequency: WashFrequency | null
  heating_tools_styling_chemicals: boolean
  salon_treatments: boolean
  salon_treatment_detail?: string
}

export interface ProductEntry {
  used: boolean
  duration?: ProductDuration
  helped?: boolean
  side_effects?: boolean
}

export interface ProcedureEntry {
  done: boolean
  sessions?: SessionCount
  helped?: boolean
}

export interface FormData {
  // Section A
  age_hair_loss_began: number | null
  duration: Duration | null
  family_history: FamilyHistory[]
  pattern: Pattern[]
  // Section B
  diagnosed_conditions: Condition[]
  menstrual_cycle: MenstrualCycle | null
  pregnancy_related: PregnancyStatus | null
  adult_acne_oily_skin: boolean | null
  excess_body_facial_hair: boolean | null
  // Section C
  past_6_months: Trigger[]
  habits: HabitData
  // Section D
  products: {
    medicated_shampoos: ProductEntry
    hair_oils_serums: ProductEntry
    topical_minoxidil: ProductEntry
    oral_minoxidil: ProductEntry
    supplements: ProductEntry
  }
  procedures: {
    prp_gfc_iprf: ProcedureEntry
    stem_cells_exosomes: ProcedureEntry
    hair_transplant: ProcedureEntry
    other: ProcedureEntry
  }
  past_treatment_side_effects: boolean | null
  past_treatment_side_effects_desc?: string
  // Section E
  sample_type: SampleType | null
  consent: boolean | null
  // Internal — not in output
  _isFemaleConfirmed: boolean | null  // true=female, false=not female, null=unknown
  _askedFemaleQuestion: boolean
}

export const initialFormData: FormData = {
  age_hair_loss_began: null,
  duration: null,
  family_history: [],
  pattern: [],
  diagnosed_conditions: [],
  menstrual_cycle: null,
  pregnancy_related: null,
  adult_acne_oily_skin: null,
  excess_body_facial_hair: null,
  past_6_months: [],
  habits: {
    smoking: false,
    smoking_severity: undefined,
    alcohol: false,
    hard_water: false,
    hair_wash_frequency: null,
    heating_tools_styling_chemicals: false,
    salon_treatments: false,
    salon_treatment_detail: undefined,
  },
  products: {
    medicated_shampoos: { used: false },
    hair_oils_serums: { used: false },
    topical_minoxidil: { used: false },
    oral_minoxidil: { used: false },
    supplements: { used: false },
  },
  procedures: {
    prp_gfc_iprf: { done: false },
    stem_cells_exosomes: { done: false },
    hair_transplant: { done: false },
    other: { done: false },
  },
  past_treatment_side_effects: null,
  past_treatment_side_effects_desc: undefined,
  sample_type: null,
  consent: null,
  _isFemaleConfirmed: null,
  _askedFemaleQuestion: false,
}