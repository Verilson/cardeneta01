import { Perfil } from '@prisma/client'
import { Router } from 'express'
import { criar, listar, listarTipos, obter } from '../controllers/ocorrencia.controller'
import { exigirAutenticacao, exigirPerfil } from '../middleware/autenticacao'
import * as medidas from '../controllers/medida.controller'

export const ocorrenciaRouter = Router()
ocorrenciaRouter.use(exigirAutenticacao, exigirPerfil(Perfil.COORDENADOR))
ocorrenciaRouter.get('/', listar)
ocorrenciaRouter.post('/', criar)
ocorrenciaRouter.get('/:id', obter)
ocorrenciaRouter.get('/:ocorrenciaId/medidas', medidas.listar)
ocorrenciaRouter.post('/:ocorrenciaId/medidas', medidas.registar)

export const tipoOcorrenciaRouter = Router()
tipoOcorrenciaRouter.get(
  '/',
  exigirAutenticacao,
  exigirPerfil(Perfil.ADMIN, Perfil.COORDENADOR),
  listarTipos,
)
