"use client"

import { useState } from "react"
import { X, Plus } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface TagEditorProps {
  tags: string[]
  onTagsChange: (tags: string[]) => void
  placeholder?: string
  className?: string
}

export function TagEditor({
  tags,
  onTagsChange,
  placeholder = "Add a tag...",
  className,
}: TagEditorProps) {
  const [tagInput, setTagInput] = useState("")

  function handleAddTag() {
    const tag = tagInput.trim()
    if (tag && !tags.includes(tag)) {
      onTagsChange([...tags, tag])
      setTagInput("")
    }
  }

  function handleRemoveTag(tag: string) {
    onTagsChange(tags.filter((t) => t !== tag))
  }

  return (
    <div className={cn("space-y-1.5", className)}>
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600"
            >
              {tag}
              <Button
                variant="ghost"
                size="icon-xs"
                onClick={() => handleRemoveTag(tag)}
                className="h-4 w-4 text-gray-400 hover:text-gray-600"
                aria-label={`Remove tag ${tag}`}
              >
                <X className="h-3 w-3" />
              </Button>
            </span>
          ))}
        </div>
      )}
      <div className="flex gap-2">
        <Input
          value={tagInput}
          onChange={(e) => setTagInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault()
              handleAddTag()
            }
          }}
          placeholder={placeholder}
          className="flex-1"
        />
        <Button
          variant="outline"
          size="sm"
          onClick={handleAddTag}
          disabled={!tagInput.trim()}
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add
        </Button>
      </div>
    </div>
  )
}
