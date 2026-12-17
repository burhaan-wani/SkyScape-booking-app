import { z } from "zod";

export const registerSchema = z.object({
    name: z.string().min(1),
    email: z.string().pipe(z.email()),
    password: z.string().min(4),
});

export type RegisterSchemaParams = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
    email: z.string().pipe(z.email()),
    password: z.string(),
});

export type LoginSchemaParams = z.infer<typeof loginSchema>;
