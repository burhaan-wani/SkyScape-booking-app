"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import SocialAuthButtons from "./SocialAuthButtons";
import { useAuthModal } from "@/hooks/useAuthModal";
import { SubmitHandler, useForm } from "react-hook-form";
import { loginSchema, LoginSchemaParams } from "@/lib/validations";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import toast from "react-hot-toast";

export default function LoginForm() {
    const setMode = useAuthModal((state) => state.setMode);
    const [showPassword, setShowPassword] = useState(false);

    const {
        register,
        handleSubmit,
        clearErrors,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<LoginSchemaParams>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const onSubmit: SubmitHandler<LoginSchemaParams> = async (data) => {
        try {
            await signIn("credentials", data);
            toast.success("Logged in successfully");
            reset();
        } catch (error) {
            toast.error(
                error instanceof Error ? error.message : "Something went wrong",
            );
        }
    };
    return (
        <div className="flex flex-col">
            <h3 className="mb-5 text-[22px] font-semibold text-[#222222]">
                Welcome back
            </h3>

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-4"
            >
                <div className="overflow-hidden rounded-lg border border-[#B0B0B0] focus-within:border-[#222222] focus-within:ring-1 focus-within:ring-[#222222]">
                    <div className="border-b border-[#B0B0B0] px-3.5 py-2.5">
                        <label
                            htmlFor="login-email"
                            className="block text-xs font-medium text-[#717171]"
                        >
                            Email
                        </label>
                        <input
                            id="login-email"
                            type="email"
                            {...register("email", {
                                required: "Email is required",
                                onChange: () => clearErrors(["email"]),
                            })}
                            placeholder="name@example.com"
                            className="mt-0.5 w-full bg-transparent text-sm text-[#222222] placeholder-[#717171] focus:outline-none"
                        />
                        {errors.email && (
                            <p
                                role="alert"
                                className="text-xs text-red-500 mt-1"
                            >
                                {errors.email.message}
                            </p>
                        )}
                    </div>

                    <div className="relative px-3.5 py-2.5 pr-10">
                        <label
                            htmlFor="login-password"
                            className="block text-xs font-medium text-[#717171]"
                        >
                            Password
                        </label>
                        <input
                            id="login-password"
                            type={showPassword ? "text" : "password"}
                            {...register("password", {
                                required: "Password is required",
                                onChange: () => clearErrors(["password"]),
                            })}
                            placeholder="Enter your password"
                            className="mt-0.5 w-full bg-transparent text-sm text-[#222222] placeholder-[#717171] focus:outline-none"
                        />
                        {errors.password && (
                            <p
                                role="alert"
                                className="text-xs text-red-500 mt-1"
                            >
                                {errors.password.message}
                            </p>
                        )}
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
                    {isSubmitting ? "Signing In..." : "Continue"}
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
                Don&apos;t have an account?{" "}
                <button
                    type="button"
                    onClick={() => setMode("signup")}
                    className="font-semibold text-[#222222] underline hover:text-black"
                >
                    Sign up
                </button>
            </p>
        </div>
    );
}
