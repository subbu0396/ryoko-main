"use client"

import { useState } from "react"
import { Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ConfirmDialog } from "@/components/shared/confirm-dialog"
import { useCollaborationStore } from "@/stores/collaboration-store"
import { useToastAction } from "@/hooks/use-toast-action"
import { MOCK_USER } from "@/lib/constants"
import { RsvpStatus } from "@/components/sharing/rsvp-status"
import { Separator } from "@/components/ui/separator"
import type { CollaboratorRole } from "@/types"

interface CollaboratorListProps {
  tripId: string
}

const roleColors: Record<CollaboratorRole, { bg: string; text: string }> = {
  organizer: { bg: "bg-orange-100", text: "text-orange-700" },
  member: { bg: "bg-blue-100", text: "text-blue-700" },
  viewer: { bg: "bg-gray-100", text: "text-gray-600" },
}

export function CollaboratorList({ tripId }: CollaboratorListProps) {
  const collaborators = useCollaborationStore((s) => s.collaborators)
  const removeCollaborator = useCollaborationStore((s) => s.removeCollaborator)
  const updateRsvp = useCollaborationStore((s) => s.updateRsvp)
  const [confirmRemoveId, setConfirmRemoveId] = useState<string | null>(null)
  const { run, isPending } = useToastAction()

  const filtered = collaborators.filter((c) => c.tripId === tripId)

  if (filtered.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-gray-400">
        No collaborators yet. Invite someone to get started.
      </p>
    )
  }

  return (
    <>
    <div className="space-y-0">
      {filtered.map((collab, i) => {
        const rc = roleColors[collab.role]
        const isCurrentUser = collab.id === MOCK_USER.id || collab.name === MOCK_USER.name

        return (
          <div key={collab.id}>
            <div className="flex items-center gap-3 py-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-200 text-sm font-medium text-gray-600">
                {collab.name.charAt(0)}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-medium">{collab.name}</span>
                  {isCurrentUser && (
                    <span className="rounded bg-gray-100 px-1.5 py-0.5 text-[10px] font-medium text-gray-500">
                      You
                    </span>
                  )}
                </div>
                <p className="truncate text-sm text-gray-500">{collab.email}</p>
              </div>

              <span
                className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${rc.bg} ${rc.text}`}
              >
                {collab.role}
              </span>

              <RsvpStatus
                status={collab.rsvpStatus}
                editable={isCurrentUser}
                onStatusChange={(status) => updateRsvp(collab.id, status)}
              />

              {collab.role !== "organizer" && (
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Remove collaborator"
                  onClick={() => setConfirmRemoveId(collab.id)}
                  className="text-gray-400 hover:text-red-500"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </div>
            {i < filtered.length - 1 && <Separator />}
          </div>
        )
      })}
    </div>

    <ConfirmDialog
        open={confirmRemoveId !== null}
        onOpenChange={(open) => { if (!open) setConfirmRemoveId(null) }}
        title="Remove collaborator?"
        description="This person will lose access to this trip."
        variant="destructive"
        confirmLabel="Remove"
        isPending={isPending}
        onConfirm={() => {
          run(() => removeCollaborator(confirmRemoveId!), { success: "Collaborator removed" })
          setConfirmRemoveId(null)
        }}
    />
    </>
  )
}
