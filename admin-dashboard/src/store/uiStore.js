import { create } from "zustand"
import { persist } from "zustand/middleware"

export const useUIStore = create(
  persist(
    (set) => ({
      sidebarOpen: true,

      toggleSidebar: () =>
        set((state) => ({ sidebarOpen: !state.sidebarOpen })),
    }),
    {
      name: "ui-storage",
    }
  )
)