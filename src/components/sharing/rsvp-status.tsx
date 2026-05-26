"use client"

import { Clock, CheckCircle2, XCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { RsvpStatus as RsvpStatusType } from "@/types"

interface RsvpStatusProps {
  status: RsvpStatusType
  editable?: boolean
  onStatusChange?: (status: RsvpStatusType) => void
}

const config: Record<
  RsvpStatusType,
  { bg: string; text: string; icon: React.ElementType; label: string }
> = {
  pending: {
    bg: "bg-yellow-100",
    text: "text-yellow-700",
    icon: Clock,
    label: "Pending",
  },
  accepted: {
    bg: "bg-green-100",
    text: "text-green-700",
    icon: CheckCircle2,
    label: "Accepted",
  },
  declined: {
    bg: "bg-red-100",
    text: "text-red-700",
    icon: XCircle,
    label: "Declined",
  },
}

export function RsvpStatus({
  status,
  editable = false,
  onStatusChange,
}: RsvpStatusProps) {
  const { bg, text, icon: Icon, label } = config[status]

  function handleClick() {
    if (!editable || !onStatusChange) return
    const next: RsvpStatusType = status === "accepted" ? "declined" : "accepted"
    onStatusChange(next)
  }

  return (
    <Button
      variant="ghost"
      size="xs"
      onClick={editable ? handleClick : undefined}
      disabled={!editable}
      className={`rounded-full ${bg} ${text} ${
        editable ? "cursor-pointer hover:opacity-80" : "cursor-default"
      } disabled:cursor-default`}
    >
      <Icon className="h-3 w-3" />
      {label}
    </Button>
  )
}
