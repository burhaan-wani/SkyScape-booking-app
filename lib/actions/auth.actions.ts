"use server";

import { saltAndHashPassword } from "../password";
import { prisma } from "../prisma";
import { registerSchema, RegisterSchemaParams } from "../validations";

export async function registerUser(params: RegisterSchemaParams) {
    const validationResult = registerSchema.safeParse(params);
    if (!validationResult.success) {
        return {
            success: false,
            message: "Please provide valid registration details.",
        };
    }

    const { name, password } = validationResult.data;

    const email = validationResult.data.email.toLowerCase();

    const hashedPassword = await saltAndHashPassword(password);

    try {
        await prisma.user.create({
            data: {
                name,
                email,
                hashedPassword,
            },
        });

        return {
            success: true,
            message: "User registered successfully",
        };
    } catch (error) {
        if (
            typeof error === "object" &&
            error !== null &&
            "code" in error &&
            error.code === "P2002"
        ) {
            return {
                success: false,
                message: "An account with this email already exists.",
            };
        }

        throw error;
    }
}
