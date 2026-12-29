import { app } from './app'

const PORT = Number(process.env.PORT ?? 3000)

app.listen(PORT, () => {
  console.log(`API Caderneta Digital a escutar em http://localhost:${PORT}/api/v1`)
})

