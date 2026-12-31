import { hash } from '@node-rs/argon2'
import { EstadoUtilizador, Perfil, PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const SENHA_PADRAO_FICTICIA = 'Caderneta@2026'

async function main() {
  const passwordHash = await hash(SENHA_PADRAO_FICTICIA)

  // Utilizadores fictícios dos três perfis (Lei n.º 22/11)
  const utilizadores = [
    {
      nome: 'Administrador Fictício',
      email: 'admin@escola-exemplo.ao',
      perfil: Perfil.ADMIN,
    },
    {
      nome: 'Ana Ferreira',
      email: 'coordenador@escola-exemplo.ao',
      perfil: Perfil.COORDENADOR,
    },
    {
      nome: 'Carlos Mendes',
      email: 'direccao@escola-exemplo.ao',
      perfil: Perfil.DIRECCAO,
    },
  ]

  for (const u of utilizadores) {
    await prisma.utilizador.upsert({
      where: { email: u.email },
      update: { nome: u.nome, perfil: u.perfil, estado: EstadoUtilizador.ACTIVO },
      create: {
        nome: u.nome,
        email: u.email,
        passwordHash,
        perfil: u.perfil,
        estado: EstadoUtilizador.ACTIVO,
      },
    })
  }

  // Catálogos iniciais fictícios
  const turnoManha = await prisma.turno.upsert({
    where: { nome: 'Manhã' },
    update: {},
    create: { nome: 'Manhã' },
  })
  await prisma.turno.upsert({
    where: { nome: 'Tarde' },
    update: {},
    create: { nome: 'Tarde' },
  })

  const cursoInfo = await prisma.curso.upsert({
    where: { nome: 'Informática de Gestão' },
    update: {},
    create: { nome: 'Informática de Gestão' },
  })

  const classe11 = await prisma.classe.upsert({
    where: { nome: '11.ª Classe' },
    update: {},
    create: { nome: '11.ª Classe' },
  })

  const turma11A = await prisma.turma.upsert({
    where: { codigo: 'IG-11A' },
    update: {},
    create: {
      codigo: 'IG-11A',
      anoLectivo: '2026/2027',
      turnoId: turnoManha.id,
      cursoId: cursoInfo.id,
      classeId: classe11.id,
    },
  })

  const turma11B = await prisma.turma.upsert({
    where: { codigo: 'IG-11B' },
    update: {},
    create: {
      codigo: 'IG-11B',
      anoLectivo: '2026/2027',
      turnoId: turnoManha.id,
      cursoId: cursoInfo.id,
      classeId: classe11.id,
    },
  })

  // Alunos fictícios de duas turmas
  const alunos = [
    { numeroProcesso: 'PROC-2026-001', nome: 'Beatriz Fictícia', turmaId: turma11A.id },
    { numeroProcesso: 'PROC-2026-002', nome: 'Daniel Fictício', turmaId: turma11A.id },
    { numeroProcesso: 'PROC-2026-003', nome: 'Elisa Fictícia', turmaId: turma11B.id },
  ]
  for (const aluno of alunos) {
    await prisma.aluno.upsert({
      where: { numeroProcesso: aluno.numeroProcesso },
      update: {},
      create: aluno,
    })
  }

  for (const nome of ['Indisciplina', 'Atraso', 'Agressão', 'Falta de material']) {
    await prisma.tipoOcorrencia.upsert({
      where: { nome },
      update: {},
      create: { nome },
    })
  }

  console.log('Seed fictício executado com sucesso.')
}

main()
  .catch((err) => {
    console.error('Erro ao executar seed:', err)
    process.exitCode = 1
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

