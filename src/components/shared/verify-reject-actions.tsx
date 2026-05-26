"use client"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { VerificationStatus } from "@/types"

interface VerifyRejectActionsProps {
  placeId: string
  status: VerificationStatus
  onVerify: () => void
  onReject: () => void
  size?: "sm" | "default"
  className?: string
}

export function VerifyRejectActions({
  status,
  onVerify,
  onReject,
  size = "default",
  className,
}: VerifyRejectActionsProps) {
  if (status === "verified") {
    return (
      <div className={cn("flex", className)}>
        <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2 py-0.5 text-xs font-medium text-green-600">
          Verified
        </span>
      </div>
    )
  }

  if (status === "rejected") {
    return (
      <div className={cn("flex", className)}>
        <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2 py-0.5 text-xs font-medium text-red-500">
          Rejected
        </span>
      </div>
    )
  }

  return (
    <div className={cn("flex gap-3", className)}>
      <Button
        variant="outline"
        size={size}
        className="flex-1 border-green-300 text-green-600 hover:bg-green-50"
        onClick={onVerify}
      >
        Verify
      </Button>
      <Button
        variant="outline"
        size={size}
        className="flex-1 border-red-300 text-red-500 hover:bg-red-50"
        onClick={onReject}
      >
        Reject
      </Button>
    </div>
  )
}
