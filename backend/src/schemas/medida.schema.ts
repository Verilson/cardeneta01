import { z } from 'zod'
import { idSchema } from './ocorrencia.schema'

export const criarMedidaSchema = z.object({
  alunoId: z.coerce
    .number({ error: 'Indique o aluno.' })
    .int('Indique o aluno.')
    .positive('Indique o aluno.'),
  descricao: z
    .string({ error: 'Indique a descrição da medida.' })
    .trim()
    .min(1, 'Indique a descrição da medida.'),
  prazo: z.iso
    .datetime({ offset: true, error: 'Indique o prazo no formato ISO 8601.' })
    .transform((valor) => new Date(valor))
    .optional(),
})

export const ocorrenciaIdSchema = idSchema

export type CriarMedida = z.infer<typeof criarMedidaSchema>