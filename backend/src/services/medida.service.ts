import { prisma } from '../lib/prisma'
import { ErroApp } from '../middleware/erro'
import type { CriarMedida } from '../schemas/medida.schema'

async function exigirOcorrencia(id: number) {
  const ocorrencia = await prisma.ocorrencia.findUnique({ where: { id } })

  if (!ocorrencia) {
    throw new ErroApp(404, 'NAO_ENCONTRADO', 'Ocorrência não encontrada.')
  }

  return ocorrencia
}

export async function registarMedida(ocorrenciaId: number, dados: CriarMedida) {
  const ocorrencia = await exigirOcorrencia(ocorrenciaId)

  if (ocorrencia.anuladaEm) {
    throw new ErroApp(
      422,
      'REGRA_NEGOCIO',
      'Não é possível registar medidas numa ocorrência anulada.',
    )
  }

  // RN03: a medida só pode ser aplicada a um aluno desta ocorrência.
  const ligacao = await prisma.ocorrenciaAluno.findUnique({
    where: {
      ocorrenciaId_alunoId: { ocorrenciaId, alunoId: dados.alunoId },
    },
  })

  if (!ligacao) {
    throw new ErroApp(422, 'REGRA_NEGOCIO', 'O aluno não faz parte desta ocorrência.')
  }

  const dataAplicacao = new Date()

  if (dados.prazo && dados.prazo < dataAplicacao) {
    throw new ErroApp(
      422,
      'REGRA_NEGOCIO',
      'O prazo não pode ser anterior à data de aplicação.',
    )
  }

  return prisma.medida.create({
    data: { ...dados, ocorrenciaId, dataAplicacao },
  })
}

export async function listarMedidas(ocorrenciaId: number) {
  await exigirOcorrencia(ocorrenciaId)

  return prisma.medida.findMany({
    where: { ocorrenciaId },
    orderBy: { dataAplicacao: 'desc' },
  })
}