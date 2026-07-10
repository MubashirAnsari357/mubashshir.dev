import { z } from "zod"

/** Shared by the client form (RHF resolver) and the server action. */
export const contactSchema = z.object({
  name: z
    .string()
    .min(2, "Tell me your name — at least 2 characters.")
    .max(100, "That's a very long name."),
  email: z.email("Enter a valid email address."),
  subject: z
    .string()
    .min(3, "A few words about the topic helps.")
    .max(150, "Keep the subject under 150 characters."),
  message: z
    .string()
    .min(10, "Give me a little more to go on — at least 10 characters.")
    .max(1000, "Keep it under 1,000 characters."),
})

export type ContactInput = z.infer<typeof contactSchema>

export const MESSAGE_MAX_LENGTH = 1000
