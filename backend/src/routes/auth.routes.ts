
import { Router } from 'express'
import {
  login,
  logout,
  me,
  registar,
} from '../controllers/auth.controller'

import {
  exigirAdministrador,
  exigirAutenticacao,
} from '../middleware/autenticacao'

export const authRouter = Router()

// Rotas de autenticação.
authRouter.post('/login', login)
authRouter.post('/logout', exigirAutenticacao, logout)
authRouter.get('/me', exigirAutenticacao, me)

// Apenas administradores autenticados podem criar utilizadores.
authRouter.post(
  '/utilizadores',
  exigirAutenticacao,
  exigirAdministrador,
  registar,
)
