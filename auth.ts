import NextAuth from "next-auth";

import GitHub from "next-auth/providers/github";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";

import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "./lib/prisma";
import { loginSchema } from "./lib/validations";
import { verifyPassword } from "./lib/password";

export const { handlers, auth, signIn, signOut } = NextAuth({
    adapter: PrismaAdapter(prisma),
    callbacks: {
        jwt({ token, user }) {
            if (user) {
                token.id = user.id;
            }

            return token;
        },

        session({ session, token }) {
            session.user.id = token.id as string;

            return session;
        },
    },
    providers: [
        Credentials({
            credentials: {
                email: {
                    type: "email",
                    label: "Email",
                    placeholder: "johndoe@gmail.com",
                },
                password: {
                    type: "password",
                    label: "Password",
                    placeholder: "*****",
                },
            },
            async authorize(credentials) {
                const validationResult = loginSchema.safeParse(credentials);
                if (!validationResult.success) return null;

                const { email, password } = validationResult.data;
                const user = await prisma.user.findUnique({
                    where: { email },
                });
                if (!user) return null;

                const comparePassword = verifyPassword(
                    password,
                    user.hashedPassword as string,
                );

                if (!comparePassword) return null;
                return {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    image: user.image,
                };
            },
        }),
        Google,
        GitHub,
    ],
    session: {
        strategy: "jwt",
    },
});
