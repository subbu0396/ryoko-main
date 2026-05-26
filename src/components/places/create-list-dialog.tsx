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
import { TagEditor } from "@/components/shared/tag-editor"
import { usePlaceStore } from "@/stores/place-store"
import { useToastAction } from "@/hooks/use-toast-action"

interface CreateListDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CreateListDialog({ open, onOpenChange }: CreateListDialogProps) {
  const createResearchList = usePlaceStore((s) => s.createResearchList)
  const { run, isPending } = useToastAction()

  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [tags, setTags] = useState<string[]>([])

  async function handleCreate() {
    if (!name.trim()) return
    const trimmedName = name.trim()
    const res = await run(
      () => createResearchList({ name: trimmedName, description: description.trim(), tags }),
      { success: `List "${trimmedName}" created` }
    )
    if (res.ok) {
      setName("")
      setDescription("")
      setTags([])
      onOpenChange(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create Research List</DialogTitle>
          <DialogDescription>
            Organize your extracted places into a research list
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="cld-name" className="text-sm font-medium">
              Name
            </label>
            <Input
              id="cld-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Bali Food Spots"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="cld-desc" className="text-sm font-medium">
              Description
            </label>
            <Textarea
              id="cld-desc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief description of this list"
              rows={2}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium">Tags</label>
            <TagEditor
              tags={tags}
              onTagsChange={setTags}
              placeholder="Add a tag..."
            />
          </div>
        </div>

        <DialogFooter>
          <Button onClick={handleCreate} disabled={!name.trim()} isLoading={isPending} loadingText="Creating...">
            Create List
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
