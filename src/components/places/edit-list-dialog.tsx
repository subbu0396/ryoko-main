"use client"

import { useState, useEffect } from "react"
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
import type { ResearchList } from "@/types"

interface EditListDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  list: ResearchList
}

export function EditListDialog({ open, onOpenChange, list }: EditListDialogProps) {
  const updateResearchList = usePlaceStore((s) => s.updateResearchList)
  const { run, isPending } = useToastAction()

  const [name, setName] = useState(list.name)
  const [description, setDescription] = useState(list.description)
  const [tags, setTags] = useState<string[]>([...list.tags])

  useEffect(() => {
    setName(list.name)
    setDescription(list.description)
    setTags([...list.tags])
  }, [list.id, list.name, list.description, list.tags])

  async function handleSave() {
    if (!name.trim()) return
    const res = await run(
      () => updateResearchList(list.id, {
        name: name.trim(),
        description: description.trim(),
        tags,
      }),
      { success: "List updated" }
    )
    if (res.ok) {
      onOpenChange(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Research List</DialogTitle>
          <DialogDescription>
            Update the list name, description, and tags
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="eld-name" className="text-sm font-medium">
              Name
            </label>
            <Input
              id="eld-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Bali Food Spots"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="eld-desc" className="text-sm font-medium">
              Description
            </label>
            <Textarea
              id="eld-desc"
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
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={!name.trim()} isLoading={isPending} loadingText="Saving...">
            Save Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
