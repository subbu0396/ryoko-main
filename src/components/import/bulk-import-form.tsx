"use client"

import { useState, useMemo, useCallback, useRef } from "react"
import { CheckCircle2, XCircle, Link as LinkIcon } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { ImportProgress } from "@/components/import/import-progress"
import { BatchResults } from "@/components/import/batch-results"
import { useReelStore } from "@/stores/reel-store"
import { simulateBulkExtraction } from "@/lib/mock-data"
import type { PlaceCard } from "@/types"

const URL_RE = /^https?:\/\/.+/i

type Phase = "input" | "importing" | "results"

interface UrlStatus {
  url: string
  status: "pending" | "processing" | "complete" | "failed"
  result?: PlaceCard
}

export function BulkImportForm() {
  const [phase, setPhase] = useState<Phase>("input")
  const [text, setText] = useState("")
  const [urlStatuses, setUrlStatuses] = useState<UrlStatus[]>([])
  const [results, setResults] = useState<PlaceCard[]>([])
  const cancelledRef = useRef(false)

  const startBulkImport = useReelStore((s) => s.startBulkImport)

  const lines = useMemo(() => text.split("\n").filter((l) => l.trim()), [text])
  const validUrls = useMemo(() => lines.filter((l) => URL_RE.test(l.trim())), [lines])

  const handleImport = useCallback(async () => {
    const urls = validUrls.map((u) => u.trim())
    if (urls.length === 0) return

    cancelledRef.current = false
    startBulkImport(urls)

    const statuses: UrlStatus[] = urls.map((url) => ({
      url,
      status: "pending",
    }))
    setUrlStatuses(statuses)
    setPhase("importing")
    setResults([])

    const collected: PlaceCard[] = []

    try {
      await simulateBulkExtraction(urls, (index, _total, result) => {
        if (cancelledRef.current) return

        collected.push(result)

        setUrlStatuses((prev) =>
          prev.map((item, i) => {
            if (i === index) return { ...item, status: "complete", result }
            if (i === index + 1) return { ...item, status: "processing" }
            return item
          })
        )
        setResults([...collected])
      })

      if (!cancelledRef.current) {
        setResults([...collected])
        setPhase("results")
      }
    } catch {
      toast.error("Import failed. Please try again.")
      setPhase("input")
    }
  }, [validUrls, startBulkImport])

  const handleCancel = useCallback(() => {
    cancelledRef.current = true
    setPhase("results")
  }, [])

  const handleReset = useCallback(() => {
    setPhase("input")
    setText("")
    setUrlStatuses([])
    setResults([])
    cancelledRef.current = false
  }, [])

  if (phase === "importing") {
    return (
      <ImportProgress
        urlStatuses={urlStatuses}
        total={validUrls.length}
        completed={results.length}
        onCancel={handleCancel}
      />
    )
  }

  if (phase === "results") {
    return <BatchResults results={results} onReset={handleReset} />
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5 rounded-2xl bg-white p-8 shadow-neu">
      <div>
        <h2 className="text-xl font-semibold">Bulk Import</h2>
        <p className="mt-1 text-sm text-gray-500">
          Paste multiple reel URLs, one per line
        </p>
      </div>

      <Textarea
        rows={10}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={
          "https://instagram.com/reel/...\nhttps://tiktok.com/@user/video/...\nhttps://instagram.com/reel/..."
        }
        aria-label="Reel URLs, one per line"
        className="font-mono text-sm"
      />

      {/* URL count */}
      <div className="flex items-center gap-2 text-sm">
        <LinkIcon className="h-4 w-4 text-gray-400" aria-hidden="true" />
        <span className="text-gray-600">
          <strong>{validUrls.length}</strong> valid URL{validUrls.length !== 1 ? "s" : ""} detected
        </span>
      </div>

      {/* Per-line validation preview */}
      {lines.length > 0 && (
        <ul className="max-h-40 space-y-1 overflow-y-auto rounded-lg border p-3" aria-label="URL validation preview">
          {lines.map((line, i) => {
            const trimmed = line.trim()
            const valid = URL_RE.test(trimmed)
            return (
              <li key={i} className="flex items-center gap-2 text-sm">
                {valid ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-green-500" aria-label="Valid URL" />
                ) : (
                  <XCircle className="h-4 w-4 shrink-0 text-red-400" aria-label="Invalid URL" />
                )}
                <span className={`truncate ${valid ? "text-gray-700" : "text-red-400"}`}>
                  {trimmed}
                </span>
              </li>
            )
          })}
        </ul>
      )}

      <p className="text-xs text-gray-400">
        Supports Instagram Reels and TikTok video URLs. Each URL should be on its own line.
      </p>

      <Button
        disabled={validUrls.length === 0}
        onClick={handleImport}
        className="w-full rounded-full py-3 h-auto"
      >
        Import All ({validUrls.length})
      </Button>
    </div>
  )
}
