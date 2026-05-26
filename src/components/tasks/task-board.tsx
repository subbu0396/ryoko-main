"use client"

import { useState } from "react"
import { Plus, ListChecks } from "lucide-react"
import { Button } from "@/components/ui/button"
import { EmptyState } from "@/components/shared/empty-state"
import { useCollaborationStore } from "@/stores/collaboration-store"
import { TaskCard } from "@/components/tasks/task-card"
import { CreateTaskDialog } from "@/components/tasks/create-task-dialog"
import type { TaskStatus } from "@/types"

const columns: { status: TaskStatus; label: string }[] = [
  { status: "todo", label: "To Do" },
  { status: "in_progress", label: "In Progress" },
  { status: "done", label: "Done" },
]

interface TaskBoardProps {
  tripId: string
}

export function TaskBoard({ tripId }: TaskBoardProps) {
  const tasks = useCollaborationStore((s) => s.tasks)
  const [dialogOpen, setDialogOpen] = useState(false)

  if (tasks.length === 0) {
    return (
      <div className="mt-4">
        <EmptyState
          icon={<ListChecks />}
          title="No tasks yet"
          description="Create a task to start organizing your trip."
        />
        <CreateTaskDialog open={dialogOpen} onOpenChange={setDialogOpen} tripId={tripId} />
      </div>
    )
  }

  return (
    <div className="mt-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {columns.map((col) => {
          const columnTasks = tasks.filter((t) => t.status === col.status)
          return (
            <div key={col.status} className="rounded-xl border border-gray-100 bg-gray-50/50 p-3">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-semibold">{col.label}</h3>
                  <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-gray-200 px-1.5 text-xs font-medium text-gray-600">
                    {columnTasks.length}
                  </span>
                </div>
                {col.status === "todo" && (
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label="Add task"
                    onClick={() => setDialogOpen(true)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                )}
              </div>
              <div className="space-y-2">
                {columnTasks.map((task) => (
                  <TaskCard key={task.id} task={task} />
                ))}
                {columnTasks.length === 0 && (
                  <p className="py-4 text-center text-xs text-gray-400">
                    No tasks
                  </p>
                )}
              </div>
            </div>
          )
        })}
      </div>

      <CreateTaskDialog open={dialogOpen} onOpenChange={setDialogOpen} tripId={tripId} />
    </div>
  )
}
