"use client";

import { useEffect, useRef, useState } from "react";
import { CircleUserRound, HelpCircle, Home, LogIn, Menu } from "lucide-react";
import { useAuthModal } from "@/hooks/useAuthModal";
import { useSession } from "next-auth/react";

export default function UserMenu() {
    const session = useSession();
    const { setOpen } = useAuthModal((state) => state);
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    const avatarUrl = session.data?.user?.image;

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                menuRef.current &&
                !menuRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const toggleMenu = () => setIsOpen((prev) => !prev);

    return (
        <div ref={menuRef} className="relative">
            {/* Side-by-side Avatar & Menu Buttons */}
            <div className="flex shrink-0 items-center gap-2">
                <button
                    type="button"
                    onClick={toggleMenu}
                    aria-label="User profile"
                    aria-expanded={isOpen}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F2F2F2] text-[#222222] transition-colors hover:bg-[#E5E5E5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#222222]"
                >
                    {avatarUrl ? (
                        <img
                            src={avatarUrl}
                            alt="User avatar"
                            className="h-full w-full rounded-full object-cover"
                        />
                    ) : (
                        <CircleUserRound
                            className="h-5 w-5"
                            strokeWidth={1.6}
                        />
                    )}
                </button>

                <button
                    type="button"
                    onClick={toggleMenu}
                    aria-label="Open menu"
                    aria-expanded={isOpen}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F2F2F2] text-[#222222] transition-colors hover:bg-[#E5E5E5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#222222]"
                >
                    <Menu className="h-4 w-4" strokeWidth={2} />
                </button>
            </div>

            {/* Dropdown Menu */}
            {isOpen && (
                <div className="absolute right-0 top-12 z-50 w-60 rounded-xl border border-[#EBEBEB] bg-white py-2 shadow-[0_2px_16px_rgba(0,0,0,0.12)] sm:w-64">
                    {session && session?.data?.user ? (
                        <p>{session.data?.user?.email}</p>
                    ) : (
                        <button
                            type="button"
                            onClick={() => {
                                setIsOpen(false);
                                setOpen();
                            }}
                            className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-semibold text-[#222222] transition-colors hover:bg-[#F7F7F7]"
                        >
                            <LogIn className="h-4 w-4 text-[#222222]" />
                            <span>Log in or sign up</span>
                        </button>
                    )}

                    <div className="my-1.5 h-px bg-[#EBEBEB]" />

                    <button
                        type="button"
                        onClick={() => {
                            setIsOpen(false);
                        }}
                        className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm text-[#222222] transition-colors hover:bg-[#F7F7F7]"
                    >
                        <Home className="h-4 w-4 text-[#717171]" />
                        <span>Become a host</span>
                    </button>

                    <button
                        type="button"
                        onClick={() => {
                            setIsOpen(false);
                        }}
                        className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm text-[#222222] transition-colors hover:bg-[#F7F7F7]"
                    >
                        <HelpCircle className="h-4 w-4 text-[#717171]" />
                        <span>Help Center</span>
                    </button>
                </div>
            )}
        </div>
    );
}
