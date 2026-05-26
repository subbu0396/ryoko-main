"use client"

import { Download } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface OfflineSnapshotButtonProps {
  routeActive?: boolean
}

export function OfflineSnapshotButton({ routeActive = false }: OfflineSnapshotButtonProps) {
  return (
    <Button
      variant="outline"
      onClick={() => toast.success("Map snapshot saved for offline access")}
      className={cn(
        "absolute right-4 z-20 rounded-full bg-white shadow-neu-sm hover:shadow-neu-sm active:shadow-neu-inset transition-all",
        routeActive ? "bottom-20" : "bottom-4"
      )}
    >
      <Download className="h-4 w-4" />
      Save Offline
    </Button>
  )
}
