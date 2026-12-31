
import { z } from 'zod'

// Validação dos dados enviados para iniciar sessão.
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

// Validação dos dados enviados para criar um utilizador.
export const registoSchema = z.object({
  nome: z.string().trim().min(2, 'Indique o nome.'),

  email: z
    .string()
    .trim()
    .min(1, 'Indique o e-mail.')
    .pipe(z.email('Indique um endereço de e-mail válido.')),

  password: z
    .string()
    .min(8, 'A palavra-passe deve ter pelo menos 8 caracteres.'),

  perfil: z.enum(['ADMIN', 'COORDENADOR', 'DIRECCAO']),
})

export type LoginInput = z.infer<typeof loginSchema>
export type RegistoInput = z.infer<typeof registoSchema>
