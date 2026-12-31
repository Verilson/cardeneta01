
import { hash, verify } from '@node-rs/argon2'
import {
  EstadoUtilizador,
  Prisma,
} from '@prisma/client'
import { prisma } from '../lib/prisma'
import { ErroApp } from '../middleware/erro'
import type { UtilizadorSessao } from '../types/express-session'

const seleccaoPublica = {
  id: true,
  nome: true,
  email: true,
  perfil: true,
} as const

// Autentica um utilizador através do e-mail e da palavra-passe.
export async function autenticarUtilizador(
  email: string,
  password: string,
): Promise<UtilizadorSessao | null> {
  const utilizador = await prisma.utilizador.findUnique({
    where: { email: email.toLowerCase() },
    select: {
      ...seleccaoPublica,
      passwordHash: true,
      estado: true,
    },
  })

  if (!utilizador || utilizador.estado !== EstadoUtilizador.ACTIVO) {
    return null
  }

  const passwordValida = await verify(utilizador.passwordHash, password)

  if (!passwordValida) {
    return null
  }

  return {
    id: utilizador.id,
    nome: utilizador.nome,
    email: utilizador.email,
    perfil: utilizador.perfil,
  }
}

// Cria uma conta e guarda apenas a palavra-passe protegida pelo Argon2.
export async function criarUtilizador(
  nome: string,
  email: string,
  password: string,
  perfil: 'ADMIN' | 'COORDENADOR' | 'DIRECCAO',
): Promise<UtilizadorSessao> {
  const emailNormalizado = email.toLowerCase()

  // Evita criar contas com um e-mail que já esteja registado.
  const existente = await prisma.utilizador.findUnique({
    where: { email: emailNormalizado },
  })

  if (existente) {
    throw new ErroApp(
      409,
      'EMAIL_EXISTENTE',
      'Já existe um utilizador com este e-mail.',
    )
  }

  const passwordHash = await hash(password)

  try {
    const utilizador = await prisma.utilizador.create({
      data: {
        nome,
        email: emailNormalizado,
        passwordHash,
        perfil,
      },
      select: seleccaoPublica,
    })

    return utilizador
  } catch (err) {
    // Trata também uma eventual duplicação simultânea do e-mail.
    if (
      err instanceof Prisma.PrismaClientKnownRequestError &&
      err.code === 'P2002'
    ) {
      throw new ErroApp(
        409,
        'EMAIL_EXISTENTE',
        'Já existe um utilizador com este e-mail.',
      )
    }

    throw err
  }
}

// Procura um utilizador activo através do seu identificador.
export async function obterUtilizadorPorId(
  id: number,
): Promise<UtilizadorSessao | null> {
  const utilizador = await prisma.utilizador.findUnique({
    where: { id },
    select: {
      ...seleccaoPublica,
      estado: true,
    },
  })

  if (!utilizador || utilizador.estado !== EstadoUtilizador.ACTIVO) {
    return null
  }

  return {
    id: utilizador.id,
    nome: utilizador.nome,
    email: utilizador.email,
    perfil: utilizador.perfil,
  }
}
