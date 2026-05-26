import { create } from "zustand"
import type { Collaborator, Task, Comment, RsvpStatus } from "@/types"
import { genId, mockCollaborators, mockTasks, mockComments } from "@/lib/mock-data"
import { mockLatency, shouldFail, MockOpError } from "@/lib/mock-latency"

interface CollaborationState {
  collaborators: Collaborator[]
  tasks: Task[]
  comments: Comment[]
  isLoadingCollaborators: boolean
  collaborationError: string | null

  loadCollaborationData: (tripId: string) => Promise<void>

  // Collaborators
  addCollaborator: (data: Omit<Collaborator, "id" | "invitedAt">) => Promise<void>
  removeCollaborator: (id: string) => Promise<void>
  updateRsvp: (id: string, status: RsvpStatus) => Promise<void>

  // Tasks
  createTask: (data: Omit<Task, "id" | "createdAt">) => Promise<void>
  updateTask: (id: string, updates: Partial<Task>) => Promise<void>
  deleteTask: (id: string) => Promise<void>

  // Comments
  addComment: (data: Omit<Comment, "id" | "createdAt">) => Promise<void>
  getCommentsForItem: (itemId: string, itemType: Comment["itemType"]) => Comment[]
}

export const useCollaborationStore = create<CollaborationState>((set, get) => ({
  collaborators: [],
  tasks: [],
  comments: [],
  isLoadingCollaborators: false,
  collaborationError: null,

  loadCollaborationData: async (tripId) => {
    if (get().isLoadingCollaborators) return
    set({ isLoadingCollaborators: true, collaborationError: null })
    try {
      await mockLatency("read")
      if (shouldFail()) throw new MockOpError("Failed to load collaboration data.")
      set({
        collaborators: mockCollaborators.filter((c) => c.tripId === tripId),
        tasks: mockTasks.filter((t) => t.tripId === tripId),
        comments: mockComments.filter((c) => c.tripId === tripId),
        isLoadingCollaborators: false,
      })
    } catch (e) {
      set({ isLoadingCollaborators: false, collaborationError: e instanceof Error ? e.message : "Failed to load collaboration data." })
    }
  },

  // Collaborators
  addCollaborator: async (data) => {
    const snapshot = { collaborators: get().collaborators, tasks: get().tasks, comments: get().comments }
    const collaborator: Collaborator = {
      ...data,
      id: genId("collab"),
      invitedAt: new Date().toISOString(),
    }
    set((state) => ({
      collaborators: [...state.collaborators, collaborator],
    }))
    try {
      await mockLatency("write")
      if (shouldFail()) throw new MockOpError("Failed to add collaborator.")
    } catch (e) {
      set(snapshot)
      throw e
    }
  },

  removeCollaborator: async (id) => {
    const snapshot = { collaborators: get().collaborators, tasks: get().tasks, comments: get().comments }
    set((state) => ({
      collaborators: state.collaborators.filter((c) => c.id !== id),
    }))
    try {
      await mockLatency("write")
      if (shouldFail()) throw new MockOpError("Failed to remove collaborator.")
    } catch (e) {
      set(snapshot)
      throw e
    }
  },

  updateRsvp: async (id, status) => {
    const snapshot = { collaborators: get().collaborators, tasks: get().tasks, comments: get().comments }
    set((state) => ({
      collaborators: state.collaborators.map((c) =>
        c.id === id ? { ...c, rsvpStatus: status } : c
      ),
    }))
    try {
      await mockLatency("write")
      if (shouldFail()) throw new MockOpError("Failed to update RSVP.")
    } catch (e) {
      set(snapshot)
      throw e
    }
  },

  // Tasks
  createTask: async (data) => {
    const snapshot = { collaborators: get().collaborators, tasks: get().tasks, comments: get().comments }
    const task: Task = {
      ...data,
      id: genId("task"),
      createdAt: new Date().toISOString(),
    }
    set((state) => ({
      tasks: [...state.tasks, task],
    }))
    try {
      await mockLatency("write")
      if (shouldFail()) throw new MockOpError("Failed to create task.")
    } catch (e) {
      set(snapshot)
      throw e
    }
  },

  updateTask: async (id, updates) => {
    const snapshot = { collaborators: get().collaborators, tasks: get().tasks, comments: get().comments }
    set((state) => ({
      tasks: state.tasks.map((t) => (t.id === id ? { ...t, ...updates } : t)),
    }))
    try {
      await mockLatency("write")
      if (shouldFail()) throw new MockOpError("Failed to update task.")
    } catch (e) {
      set(snapshot)
      throw e
    }
  },

  deleteTask: async (id) => {
    const snapshot = { collaborators: get().collaborators, tasks: get().tasks, comments: get().comments }
    set((state) => ({
      tasks: state.tasks.filter((t) => t.id !== id),
    }))
    try {
      await mockLatency("write")
      if (shouldFail()) throw new MockOpError("Failed to delete task.")
    } catch (e) {
      set(snapshot)
      throw e
    }
  },

  // Comments
  addComment: async (data) => {
    const snapshot = { collaborators: get().collaborators, tasks: get().tasks, comments: get().comments }
    const comment: Comment = {
      ...data,
      id: genId("comment"),
      createdAt: new Date().toISOString(),
    }
    set((state) => ({
      comments: [...state.comments, comment],
    }))
    try {
      await mockLatency("write")
      if (shouldFail()) throw new MockOpError("Failed to add comment.")
    } catch (e) {
      set(snapshot)
      throw e
    }
  },

  getCommentsForItem: (itemId, itemType) => {
    return get().comments.filter(
      (c) => c.itemId === itemId && c.itemType === itemType
    )
  },
}))
