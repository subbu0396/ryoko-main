"use client"

import { useState } from "react"
import { Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useCollaborationStore } from "@/stores/collaboration-store"
import { MOCK_USER } from "@/lib/constants"
import type { Comment } from "@/types"

interface CommentInputProps {
  tripId: string
  itemId: string
  itemType: Comment["itemType"]
}

export function CommentInput({ tripId, itemId, itemType }: CommentInputProps) {
  const [content, setContent] = useState("")
  const addComment = useCollaborationStore((s) => s.addComment)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!content.trim()) return

    addComment({
      tripId,
      itemId,
      itemType,
      authorName: MOCK_USER.name,
      content: content.trim(),
    })
    setContent("")
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2">
      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gray-200 text-[10px] font-medium text-gray-600">
        {MOCK_USER.name.charAt(0)}
      </div>
      <Input
        placeholder="Add a comment..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="flex-1"
      />
      <Button
        type="submit"
        variant="ghost"
        size="icon"
        aria-label="Send comment"
        disabled={!content.trim()}
        className="text-brand-accent hover:bg-orange-50"
      >
        <Send className="h-4 w-4" />
      </Button>
    </form>
  )
}
