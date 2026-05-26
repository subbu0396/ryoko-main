"use client"

import { useState } from "react"
import { Copy, RefreshCw } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"

interface ShareLinkPanelProps {
  tripId: string
}

export function ShareLinkPanel({ tripId }: ShareLinkPanelProps) {
  const [permission, setPermission] = useState<"view" | "edit">("view")
  const [hasExpiration, setHasExpiration] = useState(false)
  const [expirationDate, setExpirationDate] = useState("")
  const [linkKey, setLinkKey] = useState(1)

  const shareUrl = `ryoko.app/trip/${tripId}`

  function handleCopy() {
    navigator.clipboard.writeText(shareUrl)
    toast.success("Link copied!")
  }

  function handleRegenerate() {
    setLinkKey((k) => k + 1)
    toast.success("Link regenerated!")
  }

  return (
    <div className="rounded-xl bg-white p-6 shadow-neu-sm">
      <h3 className="text-lg font-semibold">Share this trip</h3>

      <div className="mt-4 flex items-center gap-2">
        <Input readOnly value={shareUrl} className="flex-1" key={linkKey} />
        <Button
          variant="outline"
          onClick={handleCopy}
        >
          <Copy className="h-4 w-4" />
          Copy
        </Button>
      </div>

      <div className="mt-4">
        <p className="mb-2 text-sm font-medium text-gray-700">Permissions</p>
        <div className="flex gap-2">
          <Button
            variant={permission === "view" ? "default" : "outline"}
            size="sm"
            onClick={() => setPermission("view")}
          >
            Can View
          </Button>
          <Button
            variant={permission === "edit" ? "default" : "outline"}
            size="sm"
            onClick={() => setPermission("edit")}
          >
            Can Edit
          </Button>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <label className="flex items-center gap-2 text-sm text-gray-700">
          <Checkbox
            checked={hasExpiration}
            onCheckedChange={(checked) => setHasExpiration(checked === true)}
          />
          Set expiration
        </label>
        {hasExpiration && (
          <Input
            type="date"
            value={expirationDate}
            onChange={(e) => setExpirationDate(e.target.value)}
            className="w-auto"
          />
        )}
      </div>

      <div className="mt-4">
        <Button
          variant="outline"
          size="sm"
          onClick={handleRegenerate}
        >
          <RefreshCw className="h-4 w-4" />
          Regenerate Link
        </Button>
      </div>
    </div>
  )
}
