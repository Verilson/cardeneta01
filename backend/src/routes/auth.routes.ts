import { Router } from 'express'
import { login, logout, me } from '../controllers/auth.controller'
import { exigirAutenticacao } from '../middleware/autenticacao'

export const authRouter = Router()

authRouter.post('/login', login)
authRouter.post('/logout', exigirAutenticacao, logout)
authRouter.get('/me', exigirAutenticacao, me)
