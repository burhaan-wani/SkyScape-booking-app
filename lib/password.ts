import { hash, compare } from "bcryptjs";

export async function saltAndHashPassword(password: string) {
    return await hash(password, 12);
}

export async function verifyPassword(password: string, hashedPassword: string) {
    return await compare(password, hashedPassword);
}
