"use client";
import { useState } from "react";
import { FormData, initialFormData } from "@/lib/types";
import { AnimatePresence, motion } from "framer-motion"
import {
  QuestionId,
  QUESTIONS,
  getNextQuestion,
  getProgress,
  inferGender,
} from "@/lib/questions";
import EmpathyToast from "./EmpathyToast";
import { getEmpathyMessage } from "@/lib/empathy";
import QuestionCard from "./QuestionCard";
import NumberInput from "./questions/NumberInput";
import SingleSelect from "./questions/SingleSelect";
import MultiSelect from "./questions/MultiSelect";
import YesNo from "./questions/YesNo";
import HabitsFlow from "./questions/HabitsFlow";
import ProductsFlow from "./questions/ProductsFlow";
import ProceduresFlow from "./questions/ProceduresFlow";
import DoctorSummary from "../summary/DoctorSummary";

export default function IntakeFlow() {
  const [currentId, setCurrentId] = useState<QuestionId>("q1");
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [history, setHistory] = useState<QuestionId[]>([]);
  const [empathyMessage, setEmpathyMessage] = useState<string | null>(null);
  const [pendingData, setPendingData] = useState<FormData | null>(null);

  function updateForm(partial: Partial<FormData>) {
    setFormData((prev) => ({ ...prev, ...partial }));
  }

  function advance(updatedData: FormData, answer?: any) {
    // Check for empathy message
    if (answer !== undefined) {
      const msg = getEmpathyMessage(currentId, answer);
      if (msg) {
        setPendingData(updatedData);
        setEmpathyMessage(msg);
        return;
      }
    }
    const next = getNextQuestion(currentId, updatedData);
    setHistory((h) => [...h, currentId]);
    setCurrentId(next);
  }

  function handleEmpathyDone() {
    if (!pendingData) return;
    const next = getNextQuestion(currentId, pendingData);
    setHistory((h) => [...h, currentId]);
    setCurrentId(next);
    setEmpathyMessage(null);
    setPendingData(null);
  }

  function goBack() {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setHistory((h) => h.slice(0, -1));
    setCurrentId(prev);
  }

  const question = QUESTIONS.find((q) => q.id === currentId);
  const progress = getProgress(currentId);

  if (empathyMessage) {
    return <EmpathyToast message={empathyMessage} onDone={handleEmpathyDone} />;
  }

  if (currentId === "summary") {
    return <DoctorSummary formData={formData} onBack={goBack} />;
  }

  if (currentId === "q_female_check") {
    return (
      <QuestionCard
        section="B"
        progress={progress}
        ttsText="Do questions about periods or pregnancy apply to you?"
      >
        <div className="flex flex-col gap-6 w-full">
          <h2 className="text-2xl font-bold text-zinc-800">
            Kya periods ya pregnancy se related questions aap par apply hote
            hain?
          </h2>
          <p className="text-zinc-400 text-sm -mt-3">
            Yeh sirf relevant questions skip karne ke liye pooch rahe hain.
          </p>
          <div className="flex gap-4 w-full">
            <button
              onClick={() => {
                const updated = {
                  ...formData,
                  _isFemaleConfirmed: true,
                  _askedFemaleQuestion: true,
                };
                updateForm(updated);
                advance(updated);
              }}
              className="flex-1 h-20 rounded-2xl text-xl font-bold border-2 border-zinc-200 bg-white text-zinc-700 hover:border-zinc-800 active:scale-95 transition-all"
            >
              Haan ✓
            </button>
            <button
              onClick={() => {
                const updated = {
                  ...formData,
                  _isFemaleConfirmed: false,
                  _askedFemaleQuestion: true,
                  menstrual_cycle: null,
                  pregnancy_related: null,
                };
                updateForm(updated);
                advance(updated);
              }}
              className="flex-1 h-20 rounded-2xl text-xl font-bold border-2 border-zinc-200 bg-white text-zinc-700 hover:border-zinc-800 active:scale-95 transition-all"
            >
              Nahi ✗
            </button>
          </div>
        </div>
      </QuestionCard>
    );
  }

  if (!question) return null;

  function renderQuestion() {
    if (!question) return null;

    switch (question.id) {
      // Q1 — Age
      case "q1":
        return (
          <NumberInput
            defaultValue={formData.age_hair_loss_began}
            onAnswer={(val) => {
              const updated = { ...formData, age_hair_loss_began: val };
              updateForm(updated);
              advance(updated);
            }}
          />
        );

      // Q2 — Duration
      case "q2":
        return (
          <SingleSelect
            options={question.options!}
            defaultValue={formData.duration}
            onAnswer={(val) => {
              const updated = { ...formData, duration: val as any };
              updateForm(updated);
              advance(updated);
            }}
          />
        );

      // Q3 — Family history
      case "q3":
        return (
          <MultiSelect
            options={question.options!}
            defaultValue={formData.family_history}
            exclusiveOption="No known family history"
            onAnswer={(vals) => {
              const updated = { ...formData, family_history: vals as any };
              updateForm(updated);
              advance(updated);
            }}
          />
        );

      // Q4 — Pattern
      case "q4":
        return (
          <MultiSelect
            options={question.options!}
            defaultValue={formData.pattern}
            illustrations={{
              "Receding hairline": "/patterns/receding.svg",
              "Thinning at crown": "/patterns/crown.svg",
              "Widening part line": "/patterns/part.svg",
              "Diffuse thinning": "/patterns/diffuse.svg",
              "Patchy loss": "/patterns/patchy.svg",
              "Sudden excessive shedding": "/patterns/shedding.svg",
            }}
            onAnswer={(vals) => {
              const updated = { ...formData, pattern: vals as any };
              updateForm(updated);
              advance(updated);
            }}
          />
        );

      // Q5 — Diagnosed conditions
      case "q5":
        return (
          <MultiSelect
            options={question.options!}
            defaultValue={formData.diagnosed_conditions}
            exclusiveOption="None"
            onAnswer={(vals) => {
              const hasPCOS = vals.includes("PCOS/PCOD");
              const updated = {
                ...formData,
                diagnosed_conditions: vals as any,
                _isFemaleConfirmed: hasPCOS
                  ? true
                  : formData._isFemaleConfirmed,
              };
              updateForm(updated);
              advance(updated, vals); // pass answer
            }}
          />
        );

      // Q6 — Menstrual cycle (female only)
      case "q6":
        return (
          <SingleSelect
            options={question.options!}
            defaultValue={formData.menstrual_cycle}
            onAnswer={(val) => {
              const updated = { ...formData, menstrual_cycle: val as any };
              updateForm(updated);
              advance(updated);
            }}
          />
        );

      // Q7 — Pregnancy (female only)
      case "q7":
        return (
          <SingleSelect
            options={question.options!}
            defaultValue={formData.pregnancy_related}
            onAnswer={(val) => {
              const updated = { ...formData, pregnancy_related: val as any };
              updateForm(updated);
              advance(updated);
            }}
          />
        );

      // Q8 — Acne / oily skin
      case "q8":
        return (
          <YesNo
            defaultValue={formData.adult_acne_oily_skin}
            onAnswer={(val) => {
              const updated = { ...formData, adult_acne_oily_skin: val };
              updateForm(updated);
              advance(updated);
            }}
          />
        );

      // Q9 — Excess body/facial hair
      case "q9":
        return (
          <YesNo
            defaultValue={formData.excess_body_facial_hair}
            onAnswer={(val) => {
              const updated = { ...formData, excess_body_facial_hair: val };
              updateForm(updated);
              advance(updated);
            }}
          />
        );

      // Q10 — Past 6 months triggers
      case "q10":
        return (
          <MultiSelect
            options={question.options!}
            defaultValue={formData.past_6_months}
            onAnswer={(vals) => {
              const updated = { ...formData, past_6_months: vals as any };
              updateForm(updated);
              advance(updated, vals); // pass answer
            }}
          />
        );

      // Q11 — Habits (complex flow)
      case "q11":
        return (
          <HabitsFlow
            defaultValue={formData.habits}
            onAnswer={(habits) => {
              const updated = { ...formData, habits };
              updateForm(updated);
              advance(updated);
            }}
          />
        );

      // Q12 — Products (complex flow)
      case "q12":
        return (
          <ProductsFlow
            defaultValue={formData.products}
            onAnswer={(products) => {
              const updated = { ...formData, products };
              updateForm(updated);
              advance(updated);
            }}
          />
        );

      // Q13 — Procedures (complex flow)
      case "q13":
        return (
          <ProceduresFlow
            defaultValue={formData.procedures}
            onAnswer={(procedures) => {
              const updated = { ...formData, procedures };
              updateForm(updated);
              advance(updated);
            }}
          />
        );

      // Q14 — Side effects from past treatment
      case "q14":
        return (
          <YesNo
            defaultValue={formData.past_treatment_side_effects}
            withDetail={true}
            detailPrompt="Kya hua tha? Thoda describe karo."
            onAnswer={(val, detail) => {
              const updated = {
                ...formData,
                past_treatment_side_effects: val,
                past_treatment_side_effects_desc: detail,
              };
              updateForm(updated);
              advance(updated);
            }}
          />
        );

      // Q15 — Sample type
      case "q15":
        return (
          <SingleSelect
            options={question.options!}
            defaultValue={formData.sample_type}
            onAnswer={(val) => {
              const updated = { ...formData, sample_type: val as any };
              updateForm(updated);
              advance(updated);
            }}
          />
        );

      // Q16 — Consent
      case "q16":
        return (
          <YesNo
            defaultValue={formData.consent}
            onAnswer={(val) => {
              const updated = { ...formData, consent: val };
              updateForm(updated);
              advance(updated, val); // pass answer
            }}
          />
        );

      default:
        return null;
    }
  }

  return (
  <QuestionCard
    section={question.section}
    progress={progress}
    ttsText={question.english}
    onBack={history.length > 0 ? goBack : undefined}
  >
    <AnimatePresence mode="wait">
      <motion.div
        key={currentId}
        initial={{ opacity: 0, x: 32 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -32 }}
        transition={{ duration: 0.18, ease: "easeOut" }}
        className="flex flex-col gap-6 w-full"
      >
        <h2 className="text-2xl font-bold text-zinc-800 leading-snug">
          {question.hinglish}
        </h2>
        {renderQuestion()}
      </motion.div>
    </AnimatePresence>
  </QuestionCard>
)
}
