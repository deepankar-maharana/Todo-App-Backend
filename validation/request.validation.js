import { z } from 'zod';

export const signupPostRequestBodySchema = z.object({
    firstname: z.string(),
    lastname: z.string().optional(),
    gender: z.string(),
    email: z.string().email(),
    password: z.string().min(6),
});


export const loginPostRequestbodySchema = z.object({
    email: z.string().email(),
    password: z.string().min(6)
});



export const todoPostRequestBodySchema = z.object({
    title: z.string(),
    description: z.string(),
    is_completed: z.boolean().default(false),
});


export const getTodoQuerrySchema = z.object({
    user_id: z.string(),
});