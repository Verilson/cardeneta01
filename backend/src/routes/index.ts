import { Router } from 'express'
import { authRouter } from './auth.routes'
import { saudeRouter } from './saude.routes'

export const apiRouter = Router()

apiRouter.use('/saude', saudeRouter)
apiRouter.use('/auth', authRouter)
