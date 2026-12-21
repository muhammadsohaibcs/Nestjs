import { z } from "zod";

export const noteSchema = z
  .object({
    title: z.string().trim().min(1).max(80),
    content: z.string().trim().min(1).max(2000),
  })
  .strict(); // unknown keys (id, ownerEmail...) are rejected, which stops mass assignment

export const loginSchema = z.object({ password: z.string().min(1).max(200) }).strict();
