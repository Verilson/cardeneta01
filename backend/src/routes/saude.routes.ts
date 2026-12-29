import { Router } from 'express'

export const saudeRouter = Router()

saudeRouter.get('/', (_req, res) => {
  res.status(200).json({
    data: {
      estado: 'ok',
      timestamp: new Date().toISOString(),
    },
  })
})

