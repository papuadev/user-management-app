import { z } from "zod";

const field = {
  name: z.string().min(1, "Name is required"),
  email: z
    .string({ error: "Email is required" })
    .check(z.email({ error: "Invalid email format" })),
};

export const userSchema = z.object(field);
