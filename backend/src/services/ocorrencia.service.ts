import type { Prisma } from '@prisma/client'
import { prisma } from '../lib/prisma'
import { ErroApp } from '../middleware/erro'
import type { CriarOcorrencia, FiltrosOcorrencia } from '../schemas/ocorrencia.schema'

const incluir = {
  tipo: true,
  criadoPor: { select: { id: true, nome: true } },
  alunos: {
    select: {
      aluno: {
        select: {
          id: true,
          numeroProcesso: true,
          nome: true,
          turma: { select: { id: true, codigo: true } },
        },
      },
    },
  },
  participantes: true,
} satisfies Prisma.OcorrenciaInclude

type OcorrenciaCompleta = Prisma.OcorrenciaGetPayload<{ include: typeof incluir }>

function formatar({ alunos, ...ocorrencia }: OcorrenciaCompleta) {
  return { ...ocorrencia, alunos: alunos.map((ligacao) => ligacao.aluno) }
}

export async function criarOcorrencia(dados: CriarOcorrencia, criadoPorId: number) {
  const { alunoIds, participantes, ...campos } = dados

  return prisma.$transaction(async (tx) => {
    const tipo = await tx.tipoOcorrencia.findUnique({ where: { id: campos.tipoId } })
    if (!tipo) {
      throw new ErroApp(422, 'REGRA_NEGOCIO', 'O tipo de ocorrência não existe. Escolha outro.')
    }

    const total = await tx.aluno.count({ where: { id: { in: alunoIds } } })
    if (total !== alunoIds.length) {
      throw new ErroApp(422, 'REGRA_NEGOCIO', 'Um dos alunos não existe. Reveja a selecção.')
    }

    const criada = await tx.ocorrencia.create({
      data: {
        ...campos,
        criadoPorId,
        alunos: { create: alunoIds.map((alunoId) => ({ alunoId })) },
        participantes: { create: participantes },
      },
      include: incluir,
    })

    return formatar(criada)
  })
}

export async function listarOcorrencias(filtros: FiltrosOcorrencia) {
  const { alunoId, turmaId, tipoId, anulada, de, ate, pagina, limite } = filtros

  const condicoes: Prisma.OcorrenciaWhereInput[] = []
  if (alunoId) condicoes.push({ alunos: { some: { alunoId } } })
  if (turmaId) condicoes.push({ alunos: { some: { aluno: { turmaId } } } })
  if (tipoId) condicoes.push({ tipoId })
  if (anulada) condicoes.push({ anuladaEm: anulada === 'true' ? { not: null } : null })
  if (de) condicoes.push({ dataHora: { gte: new Date(`${de}T00:00:00.000Z`) } })
  if (ate) condicoes.push({ dataHora: { lte: new Date(`${ate}T23:59:59.999Z`) } })

  const where: Prisma.OcorrenciaWhereInput = { AND: condicoes }

  const [ocorrencias, total] = await prisma.$transaction([
    prisma.ocorrencia.findMany({
      where,
      include: incluir,
      orderBy: { dataHora: 'desc' },
      skip: (pagina - 1) * limite,
      take: limite,
    }),
    prisma.ocorrencia.count({ where }),
  ])

  return {
    data: ocorrencias.map(formatar),
    meta: { pagina, limite, total, totalPaginas: Math.ceil(total / limite) },
  }
}

export async function obterOcorrencia(id: number) {
  const ocorrencia = await prisma.ocorrencia.findUnique({ where: { id }, include: incluir })

  if (!ocorrencia) {
    throw new ErroApp(404, 'NAO_ENCONTRADO', 'Ocorrência não encontrada.')
  }

  // Medida liga-se à ocorrência através de OcorrenciaAluno, por isso é lida à parte.
  const medidas = await prisma.medida.findMany({ where: { ocorrenciaId: id } })

  return { ...formatar(ocorrencia), medidas }
}

export function listarTipos() {
  return prisma.tipoOcorrencia.findMany({ orderBy: { nome: 'asc' } })
}
