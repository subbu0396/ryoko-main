"use client"

import { useEffect } from "react"
import { AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function RootError({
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
    <html lang="en">
      <body className="min-h-full flex items-center justify-center bg-white">
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="mb-4 text-muted-foreground">
            <AlertTriangle className="h-12 w-12" />
          </div>
          <h2 className="text-lg font-semibold">Something went wrong</h2>
          <p className="mt-1 max-w-sm text-sm text-muted-foreground">
            {error.message || "We hit an unexpected error. Please try again or reload the page."}
          </p>
          <Button onClick={reset} className="mt-4 rounded-full px-4">
            Try Again
          </Button>
        </div>
      </body>
    </html>
  )
}
