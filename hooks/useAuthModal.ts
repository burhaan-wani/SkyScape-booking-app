import { create } from "zustand";

interface AuthModal {
    isOpen: boolean;
    mode: "login" | "signup";
    setOpen: () => void;
    setClose: () => void;
    setMode: (modeOption: "login" | "signup") => void;
}
export const useAuthModal = create<AuthModal>((set) => ({
    isOpen: false,
    mode: "login",
    setMode: (modeOption) =>
        set((prev) => ({ mode: modeOption === "login" ? "login" : "signup" })),
    setOpen: () => set((prev) => ({ isOpen: true })),
    setClose: () => set((prev) => ({ isOpen: false })),
}));
