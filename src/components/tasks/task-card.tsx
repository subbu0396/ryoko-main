"use client"

import { useState } from "react"
import { toast } from "sonner"
import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCollaborationStore } from "@/stores/collaboration-store"
import type { Task, TaskStatus, TaskCategory } from "@/types"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import { CommentThread } from "@/components/comments/comment-thread"
import { CommentBadge } from "@/components/comments/comment-badge"

interface TaskCardProps {
  task: Task
}

const categoryColors: Record<TaskCategory, { bg: string; text: string }> = {
  booking: { bg: "bg-blue-100", text: "text-blue-700" },
  transport: { bg: "bg-green-100", text: "text-green-700" },
  gear: { bg: "bg-purple-100", text: "text-purple-700" },
  other: { bg: "bg-gray-100", text: "text-gray-700" },
}

const statusOptions: { value: TaskStatus; label: string }[] = [
  { value: "todo", label: "To Do" },
  { value: "in_progress", label: "In Progress" },
  { value: "done", label: "Done" },
]

export function TaskCard({ task }: TaskCardProps) {
  const [showComments, setShowComments] = useState(false)
  const updateTask = useCollaborationStore((s) => s.updateTask)
  const collaborators = useCollaborationStore((s) => s.collaborators)
  const commentCount = useCollaborationStore(
    (s) => s.getCommentsForItem(task.id, "task").length
  )

  const assignee = task.assigneeId
    ? collaborators.find((c) => c.id === task.assigneeId)
    : null

  const catColor = categoryColors[task.category]

  const formattedDue = task.dueDate
    ? new Date(task.dueDate + "T00:00:00").toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      })
    : null

  return (
    <div className="rounded-lg border border-gray-100 bg-white p-3 shadow-sm">
      <p className="text-sm font-medium">{task.title}</p>

      <div className="mt-2 flex items-center gap-2">
        {assignee && (
          <div className="flex items-center gap-1">
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-gray-200 text-[10px] font-medium text-gray-600">
              {assignee.name.charAt(0)}
            </div>
            <span className="text-xs text-gray-500">{assignee.name.split(" ")[0]}</span>
          </div>
        )}
        {formattedDue && (
          <span className="text-xs text-gray-500">{formattedDue}</span>
        )}
      </div>

      <div className="mt-2 flex items-center justify-between">
        <span
          className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium ${catColor.bg} ${catColor.text}`}
        >
          {task.category}
        </span>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label="Toggle comments"
            onClick={() => setShowComments((v) => !v)}
            className="text-gray-400 hover:text-gray-600"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <CommentBadge count={commentCount} />
          </Button>

          <Select
            value={task.status}
            onValueChange={async (val) => {
              const newStatus = val as TaskStatus
              await updateTask(task.id, { status: newStatus })
              const label = statusOptions.find((o) => o.value === newStatus)?.label ?? newStatus
              toast.success(`Task marked ${label}`)
            }}
          >
            <SelectTrigger size="sm" className="h-5 w-auto gap-1 border-0 bg-transparent px-1 text-[10px] text-gray-400">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {statusOptions.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {showComments && (
        <div className="mt-3 border-t border-gray-100 pt-3">
          <CommentThread
            tripId={task.tripId}
            itemId={task.id}
            itemType="task"
          />
        </div>
      )}
    </div>
  )
}
