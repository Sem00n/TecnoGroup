"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { printCostConfig } from "@/lib/print-cost"

const fieldClass =
  "w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"

function toISO(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${date.getFullYear()}-${month}-${day}`
}

function todayISO(): string {
  return toISO(new Date())
}

function addDaysISO(iso: string, days: number): string {
  const [year, month, day] = iso.split("-").map(Number)
  return toISO(new Date(year, month - 1, day + days))
}

/** ISO date from the input -> dd/mm/yyyy, the way the code is printed. */
function toPrintedDate(iso: string): string {
  const [year, month, day] = iso.split("-")
  if (!year || !month || !day) return ""
  return `${day}/${month}/${year}`
}

export function PrintCostCalculator() {
  const { maxTextLength, showCost, currency, previewImage, previewImageAlt } =
    printCostConfig

  const [manufacturingDate, setManufacturingDate] = useState("")
  const [expiryDate, setExpiryDate] = useState("")
  const [printsPerMinute, setPrintsPerMinute] = useState(200)
  const [individualText, setIndividualText] = useState("")

  // Set the defaults on the client so the page is not rendered with the
  // server's idea of today.
  useEffect(() => {
    const today = todayISO()
    setManufacturingDate(today)
    setExpiryDate(addDaysISO(today, 400))
  }, [])

  const characters =
    individualText.length + manufacturingDate.length + expiryDate.length
  const costPer1000 =
    1000 *
    (printCostConfig.solventPerMinute / Math.max(printsPerMinute, 1) +
      printCostConfig.inkPerChar * characters)
  const cost = costPer1000.toFixed(2).replace(".", ",")

  return (
    <div className="mt-14 rounded-2xl border border-border bg-card/60 p-6 md:p-10">
      <div className="mb-8 text-center">
        <div className="mb-3 flex items-center justify-center gap-3">
          <div className="h-px w-10 bg-primary" />
          <span className="text-primary text-xs font-medium tracking-wider uppercase">
            Print image cost
          </span>
          <div className="h-px w-10 bg-primary" />
        </div>
        <h3 className="text-2xl font-bold text-balance md:text-3xl">
          How Much Does My Print Image Cost?
        </h3>
        <p className="text-muted-foreground mx-auto mt-3 max-w-xl text-sm text-pretty">
          Enter the dates, the line speed and the text you print, and the
          preview shows the code as it lands on the product.
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="cost-mfg" className="mb-2 block text-sm font-medium">
                Manufacturing date
              </label>
              <input
                id="cost-mfg"
                type="date"
                value={manufacturingDate}
                onChange={(event) => setManufacturingDate(event.target.value)}
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor="cost-exp" className="mb-2 block text-sm font-medium">
                Expiry date
              </label>
              <input
                id="cost-exp"
                type="date"
                value={expiryDate}
                onChange={(event) => setExpiryDate(event.target.value)}
                className={fieldClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor="cost-ppm" className="mb-2 block text-sm font-medium">
              Prints per minute
            </label>
            <input
              id="cost-ppm"
              type="number"
              min={1}
              max={20000}
              step={1}
              value={printsPerMinute}
              onChange={(event) =>
                setPrintsPerMinute(Number(event.target.value) || 0)
              }
              className={fieldClass}
            />
          </div>

          <div>
            <div className="mb-2 flex items-baseline justify-between gap-4">
              <label htmlFor="cost-text" className="text-sm font-medium">
                Individual text
              </label>
              <span className="text-muted-foreground text-xs">
                {maxTextLength - individualText.length} characters left
              </span>
            </div>
            <textarea
              id="cost-text"
              rows={3}
              maxLength={maxTextLength}
              value={individualText}
              onChange={(event) => setIndividualText(event.target.value)}
              placeholder="Batch, line or promotion text"
              className={`${fieldClass} resize-none`}
            />
          </div>
        </div>

        <div>
          <div className="bg-muted relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-2xl border border-border">
            <Image
              src={previewImage}
              alt={previewImageAlt}
              fill
              sizes="(max-width: 1024px) 80vw, 384px"
              className="object-cover"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 px-10 text-center font-mono text-[15px] leading-snug text-black">
              <span>{toPrintedDate(manufacturingDate) || "\u2014"}</span>
              <span>{toPrintedDate(expiryDate) || "\u2014"}</span>
              {individualText && (
                <span className="whitespace-pre-line">{individualText}</span>
              )}
            </div>
          </div>

          {showCost && (
            <div className="mt-6 text-center">
              <p className="text-muted-foreground text-sm">Cost per 1,000 prints</p>
              <p className="text-primary text-3xl font-bold" aria-live="polite">
                {currency.symbol}
                {cost}
              </p>
              <p className="text-muted-foreground mx-auto mt-3 max-w-sm text-xs leading-relaxed">
                Estimate for ink and solvent only, at the line speed and text
                length entered. It does not include taxes, freight, installation
                or service.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
