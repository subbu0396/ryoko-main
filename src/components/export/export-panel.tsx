"use client"

import { FileText, Calendar, Link } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"

interface ExportPanelProps {
  tripId: string
  tripName: string
}

export function ExportPanel({ tripId, tripName }: ExportPanelProps) {
  function handlePdfDownload() {
    toast.success(`PDF downloaded: ${tripName}.pdf`)
  }

  function handleCalendarExport() {
    toast.success(`Calendar events created for ${tripName}`)
  }

  function handleCopyLink() {
    const url = `ryoko.app/trip/${tripId}`
    navigator.clipboard.writeText(url)
    toast.success("Link copied!")
  }

  const cards = [
    {
      icon: FileText,
      title: "Download PDF",
      description: "Get a formatted PDF of your complete itinerary",
      buttonLabel: "Download",
      onClick: handlePdfDownload,
    },
    {
      icon: Calendar,
      title: "Add to Calendar",
      description: "Add trip events as calendar entries (ICS format)",
      buttonLabel: "Export",
      onClick: handleCalendarExport,
    },
    {
      icon: Link,
      title: "Copy Link",
      description: "Share a read-only link with non-app users",
      buttonLabel: "Copy",
      onClick: handleCopyLink,
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {cards.map((card) => (
        <div
          key={card.title}
          className="flex flex-col items-center rounded-xl bg-white p-6 text-center shadow-neu-sm"
        >
          <card.icon className="h-12 w-12 text-gray-400" />
          <h3 className="mt-3 text-sm font-semibold">{card.title}</h3>
          <p className="mt-1 text-xs text-gray-500">{card.description}</p>
          <Button
            onClick={card.onClick}
            className="mt-4 rounded-full px-5"
          >
            {card.buttonLabel}
          </Button>
        </div>
      ))}
    </div>
  )
}
