"use client"

import { useState } from "react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import { useCollaborationStore } from "@/stores/collaboration-store"
import { useToastAction } from "@/hooks/use-toast-action"
import type { CollaboratorRole } from "@/types"
import { Clock } from "lucide-react"

interface InviteFormProps {
  tripId: string
}

export function InviteForm({ tripId }: InviteFormProps) {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [role, setRole] = useState<CollaboratorRole>("member")

  const addCollaborator = useCollaborationStore((s) => s.addCollaborator)
  const collaborators = useCollaborationStore((s) => s.collaborators)
  const { run, isPending } = useToastAction()

  const pendingInvites = collaborators.filter(
    (c) => c.rsvpStatus === "pending"
  )

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || !email.trim()) return

    const trimmedName = name.trim()
    const res = await run(
      () => addCollaborator({
        tripId,
        name: trimmedName,
        email: email.trim(),
        role,
        rsvpStatus: "pending",
      }),
      { success: `Invite sent to ${trimmedName}` }
    )
    if (res.ok) {
      setName("")
      setEmail("")
      setRole("member")
    }
  }

  return (
    <div className="rounded-xl bg-white p-6 shadow-neu-sm">
      <h3 className="text-lg font-semibold">Invite People</h3>

      <form onSubmit={handleSubmit} className="mt-4 space-y-3">
        <div>
          <label htmlFor="invite-name" className="text-sm font-medium">Name</label>
          <Input
            id="invite-name"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="invite-email" className="text-sm font-medium">Email</label>
          <Input
            id="invite-email"
            placeholder="email@example.com"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="invite-role" className="text-sm font-medium">Role</label>
          <Select value={role} onValueChange={(val) => setRole(val as CollaboratorRole)}>
            <SelectTrigger id="invite-role" className="w-full">
              <SelectValue />
            </SelectTrigger>
          <SelectContent>
            <SelectItem value="organizer">Organizer</SelectItem>
            <SelectItem value="member">Member</SelectItem>
            <SelectItem value="viewer">Viewer</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button
          type="submit"
          className="rounded-full px-5"
          isLoading={isPending}
          loadingText="Sending..."
        >
          Send Invite
        </Button>
      </form>

      {pendingInvites.length > 0 && (
        <div className="mt-6">
          <h4 className="text-sm font-medium text-gray-700">
            Pending Invites
          </h4>
          <div className="mt-2 space-y-2">
            {pendingInvites.map((collab) => (
              <div
                key={collab.id}
                className="flex items-center gap-2 text-sm text-gray-500"
              >
                <Clock className="h-3.5 w-3.5 text-yellow-500" />
                <span>{collab.name}</span>
                <span className="text-gray-400">({collab.email})</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
