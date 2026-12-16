"use client";

import Modal from "@/components/modal/Modal";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import { useAuthModal } from "@/hooks/useAuthModal";

export type AuthMode = "login" | "register";

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
    initialMode?: AuthMode;
    onLoginSubmit?: (data: { email: string; password: string }) => void;
    onRegisterSubmit?: (data: {
        name: string;
        email: string;
        password: string;
    }) => void;
    onGoogleSignIn?: () => void;
    onGithubSignIn?: () => void;
}

export default function AuthModal() {
    const { isOpen, mode, setClose } = useAuthModal((state) => state);

    return (
        <Modal
            isOpen={isOpen}
            onClose={setClose}
            title={mode === "login" ? "Log in" : "Sign up"}
        >
            {mode === "login" ? <LoginForm /> : <RegisterForm />}
        </Modal>
    );
}
