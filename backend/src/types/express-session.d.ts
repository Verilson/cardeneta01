import type { Perfil } from '@prisma/client'

export interface UtilizadorSessao {
  id: number
  nome: string
  email: string
  perfil: Perfil
}

declare module 'express-session' {
  interface SessionData {
    utilizador?: UtilizadorSessao
  }
}
