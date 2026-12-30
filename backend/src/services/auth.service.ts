import { verify } from '@node-rs/argon2'
import { EstadoUtilizador } from '@prisma/client'
import { prisma } from '../lib/prisma'
import type { UtilizadorSessao } from '../types/express-session'

const seleccaoPublica = {
  id: true,
  nome: true,
  email: true,
  perfil: true,
} as const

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
