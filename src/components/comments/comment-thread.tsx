"use client"

import { MessageSquare } from "lucide-react"
import { useCollaborationStore } from "@/stores/collaboration-store"
import { CommentInput } from "@/components/comments/comment-input"
import type { Comment } from "@/types"

interface CommentThreadProps {
  tripId: string
  itemId: string
  itemType: Comment["itemType"]
}

function formatRelativeTime(dateStr: string): string {
  const now = Date.now()
  const then = new Date(dateStr).getTime()
  const diffMs = now - then
  const diffMin = Math.floor(diffMs / 60000)
  if (diffMin < 1) return "just now"
  if (diffMin < 60) return `${diffMin}m ago`
  const diffHr = Math.floor(diffMin / 60)
  if (diffHr < 24) return `${diffHr}h ago`
  const diffDay = Math.floor(diffHr / 24)
  if (diffDay < 7) return `${diffDay}d ago`
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  })
}

export function CommentThread({
  tripId,
  itemId,
  itemType,
}: CommentThreadProps) {
  const comments = useCollaborationStore((s) =>
    s.getCommentsForItem(itemId, itemType)
  )

  return (
    <div className="space-y-3">
      {comments.length > 0 ? (
        <div className="max-h-64 space-y-3 overflow-y-auto">
          {comments.map((comment) => (
            <div key={comment.id} className="flex gap-2">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gray-200 text-[10px] font-medium text-gray-600">
                {comment.authorName.charAt(0)}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2">
                  <span className="text-sm font-medium">
                    {comment.authorName}
                  </span>
                  <span className="text-xs text-gray-400">
                    {formatRelativeTime(comment.createdAt)}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{comment.content}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="py-6 text-center text-sm text-gray-400">No comments yet. Start the conversation.</p>
      )}

      <CommentInput tripId={tripId} itemId={itemId} itemType={itemType} />
    </div>
  )
}
