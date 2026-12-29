import express from 'express'
import { apiRouter } from './routes'
import { rotaNaoEncontrada, tratadorErros } from './middleware/erro'

export const app = express()

app.use(express.json())

app.use('/api/v1', apiRouter)

app.use(rotaNaoEncontrada)
app.use(tratadorErros)

