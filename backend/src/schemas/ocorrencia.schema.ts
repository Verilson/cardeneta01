import { PapelParticipante, TipoParticipante } from '@prisma/client'
import { z } from 'zod'

const id = z.coerce.number().int().positive()

export const idSchema = id

export const criarOcorrenciaSchema = z.object({
  dataHora: z.iso
    .datetime({ offset: true, error: 'Indique a data e hora no formato ISO 8601.' })
    .transform((valor) => new Date(valor))
    .refine((data) => data <= new Date(), 'A data não pode ser futura.'),
  local: z.string().trim().min(1, 'Indique o local.'),
  tipoId: id,
  descricao: z.string().trim().min(1, 'Descreva o que aconteceu.'),
  alunoIds: z
    .array(id)
    .min(1, 'Associe pelo menos um aluno.')
    .transform((ids) => [...new Set(ids)]),
  participantes: z
    .array(
      z.object({
        nome: z.string().trim().min(1, 'Indique o nome.'),
        tipo: z.enum(TipoParticipante),
        papel: z.enum(PapelParticipante),
      }),
    )
    .default([]),
})

export const listarOcorrenciasSchema = z.object({
  alunoId: id.optional(),
  turmaId: id.optional(),
  tipoId: id.optional(),
  anulada: z.enum(['true', 'false']).optional(),
  de: z.iso.date().optional(),
  ate: z.iso.date().optional(),
  pagina: id.default(1),
  limite: id.max(100).default(20),
})

export type CriarOcorrencia = z.infer<typeof criarOcorrenciaSchema>
export type FiltrosOcorrencia = z.infer<typeof listarOcorrenciasSchema>
