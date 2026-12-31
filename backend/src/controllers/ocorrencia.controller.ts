import type { Request, Response } from 'express'
import {
  criarOcorrenciaSchema,
  idSchema,
  listarOcorrenciasSchema,
} from '../schemas/ocorrencia.schema'
import * as servico from '../services/ocorrencia.service'

// No Express 5, os erros das funções async vão directamente para o tratador de erros.
export async function criar(req: Request, res: Response): Promise<void> {
  const dados = criarOcorrenciaSchema.parse(req.body)
  const ocorrencia = await servico.criarOcorrencia(dados, req.session.utilizador!.id)
  res.status(201).json({ data: ocorrencia })
}

export async function listar(req: Request, res: Response): Promise<void> {
  const filtros = listarOcorrenciasSchema.parse(req.query)
  res.json(await servico.listarOcorrencias(filtros))
}

export async function obter(req: Request, res: Response): Promise<void> {
  const id = idSchema.parse(req.params.id)
  res.json({ data: await servico.obterOcorrencia(id) })
}

export async function listarTipos(_req: Request, res: Response): Promise<void> {
  res.json({ data: await servico.listarTipos() })
}
