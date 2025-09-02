import { z } from 'zod'

export const createPostSchema = z.object({
  caption: z.string().min(1).max(2000),
  visibility: z.enum(['public','followers','private']).optional()
})
