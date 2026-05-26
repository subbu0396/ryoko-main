import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { UserState } from "@/types"

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      signIn: () => set({ isAuthenticated: true }),
      signOut: () => set({ isAuthenticated: false }),
    }),
    {
      name: "ryoko-user",
    }
  )
)
