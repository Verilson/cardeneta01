import express from 'express'
import session from 'express-session'
import { apiRouter } from './routes'
import { rotaNaoEncontrada, tratadorErros } from './middleware/erro'

export const app = express()

app.use(express.json())

app.use(
  session({
    secret: process.env.SESSION_SECRET ?? 'dev-apenas-trocar-em-producao',
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 1000 * 60 * 60 * 8, // 8 horas
    },
  }),
)

app.use('/api/v1', apiRouter)

app.use(rotaNaoEncontrada)
app.use(tratadorErros)
