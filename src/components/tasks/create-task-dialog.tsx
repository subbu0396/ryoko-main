"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useCollaborationStore } from "@/stores/collaboration-store"
import { useToastAction } from "@/hooks/use-toast-action"
import type { TaskCategory } from "@/types"

interface CreateTaskDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  tripId: string
}

const categoryOptions: { value: TaskCategory; label: string }[] = [
  { value: "booking", label: "Booking" },
  { value: "transport", label: "Transport" },
  { value: "gear", label: "Gear" },
  { value: "other", label: "Other" },
]

export function CreateTaskDialog({ open, onOpenChange, tripId }: CreateTaskDialogProps) {
  const createTask = useCollaborationStore((s) => s.createTask)
  const { run, isPending } = useToastAction()

  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState<TaskCategory>("other")

  async function handleCreate() {
    if (!title.trim() || !tripId) return
    const res = await run(
      () => createTask({
        tripId,
        title: title.trim(),
        description: description.trim() || undefined,
        status: "todo",
        category,
      }),
      { success: "Task created" }
    )
    if (res.ok) {
      setTitle("")
      setDescription("")
      setCategory("other")
      onOpenChange(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create Task</DialogTitle>
          <DialogDescription>Add a new task for this trip</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="ctd-title" className="text-sm font-medium">
              Title
            </label>
            <Input
              id="ctd-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Book hotel in Ubud"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="ctd-desc" className="text-sm font-medium">
              Description
            </label>
            <Textarea
              id="ctd-desc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Optional details"
              rows={2}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium">Category</label>
            <Select
              value={category}
              onValueChange={(val) => setCategory(val as TaskCategory)}
            >
              <SelectTrigger className="w-full" aria-label="Task category">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categoryOptions.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <DialogFooter>
          <Button onClick={handleCreate} disabled={!title.trim()} isLoading={isPending} loadingText="Creating...">
            Create Task
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
