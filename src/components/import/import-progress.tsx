"use client"

import { Loader2, CheckCircle2, XCircle, Clock } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import type { PlaceCard } from "@/types"

interface UrlStatus {
  url: string
  status: "pending" | "processing" | "complete" | "failed"
  result?: PlaceCard
}

interface ImportProgressProps {
  urlStatuses: UrlStatus[]
  total: number
  completed: number
  onCancel: () => void
}

const statusIcon: Record<UrlStatus["status"], React.ReactNode> = {
  pending: <Clock className="h-4 w-4 text-gray-400" aria-hidden="true" />,
  processing: <Loader2 className="h-4 w-4 animate-spin text-blue-500" aria-hidden="true" />,
  complete: <CheckCircle2 className="h-4 w-4 text-green-500" aria-hidden="true" />,
  failed: <XCircle className="h-4 w-4 text-red-500" aria-hidden="true" />,
}

export function ImportProgress({
  urlStatuses,
  total,
  completed,
  onCancel,
}: ImportProgressProps) {
  const progressValue = total > 0 ? Math.round((completed / total) * 100) : 0

  return (
    <div className="mx-auto max-w-2xl space-y-5 rounded-2xl bg-white p-8 shadow-neu">
      <div>
        <h2 className="text-xl font-semibold">Importing Reels</h2>
        <p className="mt-1 text-sm text-gray-500">
          {completed} of {total} complete
        </p>
      </div>

      <Progress value={progressValue} aria-label="Import progress" />

      <div
        className="max-h-64 space-y-2 overflow-y-auto rounded-lg border p-3"
        role="list"
        aria-label="Import status list"
      >
        <AnimatePresence initial={false}>
          {urlStatuses.map((item, i) => (
            <motion.div
              key={i}
              role="listitem"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="flex items-center gap-3 rounded-lg px-2 py-1.5"
            >
              {statusIcon[item.status]}
              <span className="flex-1 truncate text-sm text-gray-700">
                {item.url}
              </span>
              {item.result && (
                <span className="shrink-0 text-xs font-medium text-green-600">
                  {item.result.name}
                </span>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <Button variant="outline" className="w-full" onClick={onCancel}>
        Cancel
      </Button>
    </div>
  )
}
