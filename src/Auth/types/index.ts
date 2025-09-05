import z from "zod";

export interface UserResponse {
  usernmae: string;
}

export const loginSchema = z.object({
  identifier: z.string(),
  password: z.string(),
});

export type LoginType = z.infer<typeof loginSchema>;

export const registerSchema = z.object({
  firstName: z.string(),
  lastName: z.string(),
  password1: z.string(),
  password2: z.string(),
  email: z.string(),
});

export type RegiterType = z.infer<typeof registerSchema>;
