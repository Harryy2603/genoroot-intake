"use client"
import { useState } from "react"
import { ProductEntry, ProductDuration } from "@/lib/types"

interface ProductData {
  medicated_shampoos: ProductEntry
  hair_oils_serums: ProductEntry
  topical_minoxidil: ProductEntry
  oral_minoxidil: ProductEntry
  supplements: ProductEntry
}

interface Props {
  onAnswer: (products: ProductData) => void
  defaultValue?: ProductData
}

const PRODUCTS = [
  { key: "medicated_shampoos", label: "Medicated / OTC Shampoo" },
  { key: "hair_oils_serums", label: "Hair Oils ya Serums" },
  { key: "topical_minoxidil", label: "Topical Minoxidil (laga ke)" },
  { key: "oral_minoxidil", label: "Oral Minoxidil (kha ke)" },
  { key: "supplements", label: "Hair Supplements / Vitamins" },
] as const

type ProductKey = typeof PRODUCTS[number]["key"]

const DURATIONS: ProductDuration[] = ["<3mo", "3-6mo", ">6mo"]
const DURATION_LABELS: Record<ProductDuration, string> = {
  "<3mo": "3 months se kam",
  "3-6mo": "3 se 6 months",
  ">6mo": "6 months se zyada",
}

export default function ProductsFlow({ onAnswer, defaultValue }: Props) {
  const [productIndex, setProductIndex] = useState(0)
  const [subStep, setSubStep] = useState<"used" | "duration" | "helped" | "side_effects">("used")
  const [data, setData] = useState<ProductData>(
    defaultValue ?? {
      medicated_shampoos: { used: false },
      hair_oils_serums: { used: false },
      topical_minoxidil: { used: false },
      oral_minoxidil: { used: false },
      supplements: { used: false },
    }
  )

  const current = PRODUCTS[productIndex]

  function updateProduct(partial: Partial<ProductEntry>) {
    setData((prev) => ({
      ...prev,
      [current.key]: { ...prev[current.key], ...partial },
    }))
  }

  function nextProduct() {
    if (productIndex < PRODUCTS.length - 1) {
      setProductIndex((i) => i + 1)
      setSubStep("used")
    } else {
      onAnswer(data)
    }
  }

  function YesNoButtons({ onYes, onNo }: { onYes: () => void; onNo: () => void }) {
    return (
      <div className="flex gap-4 w-full">
        <button onClick={onYes} className="flex-1 h-20 rounded-2xl text-xl font-bold border-2 border-zinc-200 bg-white text-zinc-700 hover:border-zinc-800 active:scale-95 transition-all">
          Haan ✓
        </button>
        <button onClick={onNo} className="flex-1 h-20 rounded-2xl text-xl font-bold border-2 border-zinc-200 bg-white text-zinc-700 hover:border-zinc-800 active:scale-95 transition-all">
          Nahi ✗
        </button>
      </div>
    )
  }

  const progress = `${productIndex + 1} of ${PRODUCTS.length}`

  if (subStep === "used") {
    return (
      <div className="flex flex-col gap-6 w-full">
        <p className="text-zinc-500 text-sm font-medium uppercase tracking-wide">
          Products · {progress}
        </p>
        <h2 className="text-2xl font-bold text-zinc-800">
          {current.label} use kiya hai kabhi?
        </h2>
        <YesNoButtons
          onYes={() => {
            updateProduct({ used: true })
            setSubStep("duration")
          }}
          onNo={() => {
            updateProduct({ used: false })
            nextProduct()
          }}
        />
      </div>
    )
  }

  if (subStep === "duration") {
    return (
      <div className="flex flex-col gap-6 w-full">
        <p className="text-zinc-500 text-sm font-medium uppercase tracking-wide">
          Products · {progress}
        </p>
        <h2 className="text-2xl font-bold text-zinc-800">
          Kitne time se use kar rahe hain?
        </h2>
        <div className="flex flex-col gap-3">
          {DURATIONS.map((d) => (
            <button
              key={d}
              onClick={() => {
                updateProduct({ duration: d })
                setSubStep("helped")
              }}
              className="w-full min-h-[56px] px-5 py-3 rounded-2xl text-left text-base font-medium border-2 border-zinc-200 bg-white text-zinc-800 hover:border-zinc-800 active:scale-95 transition-all"
            >
              {DURATION_LABELS[d]}
            </button>
          ))}
        </div>
      </div>
    )
  }

  if (subStep === "helped") {
    return (
      <div className="flex flex-col gap-6 w-full">
        <p className="text-zinc-500 text-sm font-medium uppercase tracking-wide">
          Products · {progress}
        </p>
        <h2 className="text-2xl font-bold text-zinc-800">
          Kya farak pada?
        </h2>
        <YesNoButtons
          onYes={() => {
            updateProduct({ helped: true })
            setSubStep("side_effects")
          }}
          onNo={() => {
            updateProduct({ helped: false })
            setSubStep("side_effects")
          }}
        />
      </div>
    )
  }

  if (subStep === "side_effects") {
    return (
      <div className="flex flex-col gap-6 w-full">
        <p className="text-zinc-500 text-sm font-medium uppercase tracking-wide">
          Products · {progress}
        </p>
        <h2 className="text-2xl font-bold text-zinc-800">
          Koi side effects hue?
        </h2>
        <YesNoButtons
          onYes={() => {
            updateProduct({ side_effects: true })
            nextProduct()
          }}
          onNo={() => {
            updateProduct({ side_effects: false })
            nextProduct()
          }}
        />
      </div>
    )
  }

  return null
}