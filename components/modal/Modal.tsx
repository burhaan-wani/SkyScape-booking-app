"use client";

import { useEffect } from "react";
import { X } from "lucide-react";

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    children: React.ReactNode;
}

export default function Modal({
    isOpen,
    onClose,
    title,
    children,
}: ModalProps) {
    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };

        document.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "";
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center sm:p-4"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label={title || "Modal"}
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="flex max-h-[90dvh] w-full flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl sm:max-w-[568px] sm:rounded-xl"
            >
                {/* Modal Header */}
                <div className="relative flex min-h-16 shrink-0 items-center justify-center border-b border-[#EBEBEB] px-6">
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close modal"
                        className="absolute left-4 flex h-8 w-8 items-center justify-center rounded-full text-[#222222] transition-colors hover:bg-[#F7F7F7]"
                    >
                        <X className="h-4 w-4" strokeWidth={2.2} />
                    </button>
                    {title && (
                        <h2 className="text-base font-bold text-[#222222]">
                            {title}
                        </h2>
                    )}
                </div>

                {/* Modal Body */}
                <div className="overflow-y-auto p-6">{children}</div>
            </div>
        </div>
    );
}
