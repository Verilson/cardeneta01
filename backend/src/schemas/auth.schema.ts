import { z } from 'zod'

export const loginSchema = z.object({
  email: z
    .string({ error: 'Indique o e-mail.' })
    .trim()
    .min(1, 'Indique o e-mail.')
    .pipe(z.email('Indique um endereço de e-mail válido.')),
  password: z
    .string({ error: 'Indique a palavra-passe.' })
    .min(1, 'Indique a palavra-passe.'),
})

export type LoginInput = z.infer<typeof loginSchema>
