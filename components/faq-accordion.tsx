"use client"

import { useState } from "react"
import { Plus, Minus } from "lucide-react"
import type { Faq } from "@/lib/faq-data"

export function FaqAccordion({ faqs, idPrefix = "faq" }: { faqs: Faq[]; idPrefix?: string }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="flex flex-col gap-3">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index
        const panelId = `${idPrefix}-panel-${index}`
        const buttonId = `${idPrefix}-button-${index}`
        return (
          <div
            key={faq.question}
            className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-[#14262b]/[0.06]"
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#00A7B7]/[0.04] sm:px-7"
              >
                <span
                  className={`text-base font-bold leading-snug transition-colors sm:text-lg ${
                    isOpen ? "text-[#007f8b]" : "text-[#14262b]"
                  }`}
                >
                  {faq.question}
                </span>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                    isOpen ? "bg-[#00A7B7] text-white" : "bg-[#00A7B7]/10 text-[#00A7B7]"
                  }`}
                  aria-hidden="true"
                >
                  {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="px-6 pb-6 sm:px-7"
            >
              <p className="text-base leading-relaxed text-[#4a5a5e]">
                {faq.answer}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
