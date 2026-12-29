import request from 'supertest'
import { describe, expect, it } from 'vitest'
import { app } from '../src/app'

describe('API base', () => {
  it('GET /api/v1/saude devolve 200 com estado ok', async () => {
    const res = await request(app).get('/api/v1/saude')

    expect(res.status).toBe(200)
    expect(res.body.data.estado).toBe('ok')
    expect(typeof res.body.data.timestamp).toBe('string')
  })

  it('rota inexistente devolve 404 no formato padrão de erro', async () => {
    const res = await request(app).get('/api/v1/inexistente')

    expect(res.status).toBe(404)
    expect(res.body.error.codigo).toBe('NAO_ENCONTRADO')
    expect(typeof res.body.error.mensagem).toBe('string')
  })

  it('JSON inválido devolve 400 no formato padrão de erro', async () => {
    const res = await request(app)
      .post('/api/v1/saude')
      .set('Content-Type', 'application/json')
      .send('{invalido')

    expect(res.status).toBe(400)
    expect(res.body.error.codigo).toBe('JSON_INVALIDO')
  })
})

