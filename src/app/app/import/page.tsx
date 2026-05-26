"use client"

import { AnimatedSection } from "@/components/shared/animated-section"
import { BulkImportForm } from "@/components/import/bulk-import-form"

export default function ImportPage() {
  return (
    <AnimatedSection>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Bulk Import</h1>
          <p className="mt-1 text-gray-500">
            Paste many reel URLs at once and we&apos;ll process them in the
            background. For a single URL, just paste it on your dashboard.
          </p>
        </div>

        <BulkImportForm />
      </div>
    </AnimatedSection>
  )
}
