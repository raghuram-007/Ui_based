import { create } from "zustand"

export const useModalStore = create((set) => ({
  isOpen: false,
  mode: "add",       // "add" | "edit" | "delete"
  selectedUser: null,

  openAdd: () => set({ isOpen: true, mode: "add", selectedUser: null }),
  openEdit: (user) => set({ isOpen: true, mode: "edit", selectedUser: user }),
  openDelete: (user) => set({ isOpen: true, mode: "delete", selectedUser: user }),
  close: () => set({ isOpen: false, selectedUser: null }),
}))