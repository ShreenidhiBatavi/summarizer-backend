import { z } from 'zod'

export const summarizeSchema = z.object({
  content: z
    .string()
    .min(10, 'Content is too short'),
})