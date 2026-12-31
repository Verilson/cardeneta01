import type { Request, Response } from 'express'
import { criarMedidaSchema, ocorrenciaIdSchema } from '../schemas/medida.schema'
import * as servico from '../services/medida.service'

export async function registar(req: Request, res: Response): Promise<void> {
  const ocorrenciaId = ocorrenciaIdSchema.parse(req.params.ocorrenciaId)
  const dados = criarMedidaSchema.parse(req.body)
  const medida = await servico.registarMedida(ocorrenciaId, dados)
  res.status(201).json({ data: medida })
}

export async function listar(req: Request, res: Response): Promise<void> {
  const ocorrenciaId = ocorrenciaIdSchema.parse(req.params.ocorrenciaId)
  res.json({ data: await servico.listarMedidas(ocorrenciaId) })
}