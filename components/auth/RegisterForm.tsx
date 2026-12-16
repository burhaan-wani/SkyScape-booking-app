"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import SocialAuthButtons from "./SocialAuthButtons";
import { useAuthModal } from "@/hooks/useAuthModal";

export default function RegisterForm() {
    const setMode = useAuthModal((state) => state.setMode);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
    };

    return (
        <div className="flex flex-col">
            <h3 className="mb-5 text-[22px] font-semibold text-[#222222]">
                Welcome to Airbnb
            </h3>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="overflow-hidden rounded-lg border border-[#B0B0B0] focus-within:border-[#222222] focus-within:ring-1 focus-within:ring-[#222222]">
                    <div className="border-b border-[#B0B0B0] px-3.5 py-2.5">
                        <label
                            htmlFor="register-name"
                            className="block text-xs font-medium text-[#717171]"
                        >
                            Full name
                        </label>
                        <input
                            id="register-name"
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Jane Doe"
                            className="mt-0.5 w-full bg-transparent text-sm text-[#222222] placeholder-[#717171] focus:outline-none"
                        />
                    </div>

                    <div className="border-b border-[#B0B0B0] px-3.5 py-2.5">
                        <label
                            htmlFor="register-email"
                            className="block text-xs font-medium text-[#717171]"
                        >
                            Email
                        </label>
                        <input
                            id="register-email"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="name@example.com"
                            className="mt-0.5 w-full bg-transparent text-sm text-[#222222] placeholder-[#717171] focus:outline-none"
                        />
                    </div>

                    <div className="relative px-3.5 py-2.5 pr-10">
                        <label
                            htmlFor="register-password"
                            className="block text-xs font-medium text-[#717171]"
                        >
                            Password
                        </label>
                        <input
                            id="register-password"
                            type={showPassword ? "text" : "password"}
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Create a password"
                            className="mt-0.5 w-full bg-transparent text-sm text-[#222222] placeholder-[#717171] focus:outline-none"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                            aria-label={
                                showPassword ? "Hide password" : "Show password"
                            }
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#717171] hover:text-[#222222]"
                        >
                            {showPassword ? (
                                <EyeOff className="h-4 w-4" />
                            ) : (
                                <Eye className="h-4 w-4" />
                            )}
                        </button>
                    </div>
                </div>

                <button
                    type="submit"
                    className="mt-1 w-full rounded-lg bg-linear-to-r from-[#E61E4D] via-[#E31C5F] to-[#D70466] py-3 text-base font-semibold text-white transition-opacity hover:opacity-95"
                >
                    Agree and continue
                </button>
            </form>

            {/* Divider */}
            <div className="my-5 flex items-center gap-4">
                <span className="h-px flex-1 bg-[#DDDDDD]" />
                <span className="text-xs font-medium text-[#717171]">or</span>
                <span className="h-px flex-1 bg-[#DDDDDD]" />
            </div>

            <SocialAuthButtons />

            <p className="mt-6 text-center text-sm text-[#717171]">
                Already have an account?{" "}
                <button
                    type="button"
                    onClick={() => setMode("login")}
                    className="font-semibold text-[#222222] underline hover:text-black"
                >
                    Log in
                </button>
            </p>
        </div>
    );
}
