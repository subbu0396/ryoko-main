"use client"

import { useEffect } from "react"
import { AlertTriangle } from "lucide-react"
import { EmptyState } from "@/components/shared/empty-state"

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="px-4 py-12">
      <EmptyState
        icon={<AlertTriangle />}
        title="Something went wrong"
        description={error.message || "We hit an unexpected error. Please try again or reload the page."}
        action={{ label: "Try Again", onClick: reset }}
      />
    </div>
  )
}
