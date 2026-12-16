"use client";

import { useState } from "react";
import SearchBar from "./SearchBar";
import UserMenu from "./UserMenu";
import AuthModal from "@/components/auth/AuthModal";
import Logo from "./Logo";

export default function Header() {
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

    return (
        <>
            <header className="fixed top-0 z-40 w-full border-b border-[#EBEBEB] bg-white">
                <div className="mx-auto flex h-20 max-w-360 items-center justify-between gap-3 px-4 sm:px-6 md:gap-4 md:px-10 lg:px-14">
                    <div className="hidden md:block">
                        <Logo />
                    </div>

                    <div className="flex flex-1 justify-center md:flex-initial">
                        <SearchBar />
                    </div>

                    <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                        <button
                            type="button"
                            className="hidden whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium text-[#222222] transition-colors hover:bg-[#F7F7F7] lg:block"
                        >
                            Become a host
                        </button>

                        <UserMenu />
                    </div>
                </div>
            </header>

            <AuthModal />
        </>
    );
}
