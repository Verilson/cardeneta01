import { Perfil } from '@prisma/client'
import request from 'supertest'
import { beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('../src/services/auth.service', () => ({
  autenticarUtilizador: vi.fn(),
  obterUtilizadorPorId: vi.fn(),
}))

import { app } from '../src/app'
import {
  autenticarUtilizador,
  obterUtilizadorPorId,
} from '../src/services/auth.service'

const utilizadorFicticio = {
  id: 2,
  nome: 'Ana Ferreira',
  email: 'coordenador@escola-exemplo.ao',
  perfil: Perfil.COORDENADOR,
}

describe('Rotas de autenticação (/api/v1/auth)', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('POST /login com credenciais válidas devolve 200 e cookie HttpOnly', async () => {
    vi.mocked(autenticarUtilizador).mockResolvedValueOnce(utilizadorFicticio)

    const res = await request(app).post('/api/v1/auth/login').send({
      email: 'coordenador@escola-exemplo.ao',
      password: 'PasswordFicticia123!',
    })

    expect(res.status).toBe(200)
    expect(res.body.data).toEqual(utilizadorFicticio)
    expect(res.body.data.passwordHash).toBeUndefined()

    const cookies = res.headers['set-cookie']
    const listaCookies = Array.isArray(cookies) ? cookies : cookies ? [cookies] : []
    expect(listaCookies.some((c) => c.toLowerCase().includes('httponly'))).toBe(true)
  })

  it('POST /login com credenciais inválidas devolve 401', async () => {
    vi.mocked(autenticarUtilizador).mockResolvedValueOnce(null)

    const res = await request(app).post('/api/v1/auth/login').send({
      email: 'coordenador@escola-exemplo.ao',
      password: 'errada',
    })

    expect(res.status).toBe(401)
    expect(res.body.error.codigo).toBe('CREDENCIAIS_INVALIDAS')
  })

  it('POST /login com dados inválidos devolve 422', async () => {
    const res = await request(app).post('/api/v1/auth/login').send({
      email: 'invalido',
      password: '',
    })

    expect(res.status).toBe(422)
    expect(res.body.error.codigo).toBe('DADOS_INVALIDOS')
    expect(autenticarUtilizador).not.toHaveBeenCalled()
  })

  it('GET /me sem sessão devolve 401', async () => {
    const res = await request(app).get('/api/v1/auth/me')

    expect(res.status).toBe(401)
    expect(res.body.error.codigo).toBe('NAO_AUTENTICADO')
  })

  it('POST /logout sem sessão devolve 401', async () => {
    const res = await request(app).post('/api/v1/auth/logout')

    expect(res.status).toBe(401)
    expect(res.body.error.codigo).toBe('NAO_AUTENTICADO')
  })

  it('mantém sessão em /me após login e invalida após /logout', async () => {
    vi.mocked(autenticarUtilizador).mockResolvedValueOnce(utilizadorFicticio)
    vi.mocked(obterUtilizadorPorId).mockResolvedValueOnce(utilizadorFicticio)

    const agent = request.agent(app)

    const loginRes = await agent.post('/api/v1/auth/login').send({
      email: 'coordenador@escola-exemplo.ao',
      password: 'PasswordFicticia123!',
    })
    expect(loginRes.status).toBe(200)

    const meRes = await agent.get('/api/v1/auth/me')
    expect(meRes.status).toBe(200)
    expect(meRes.body.data).toEqual(utilizadorFicticio)

    const logoutRes = await agent.post('/api/v1/auth/logout')
    expect(logoutRes.status).toBe(200)

    const meDepoisRes = await agent.get('/api/v1/auth/me')
    expect(meDepoisRes.status).toBe(401)
    expect(meDepoisRes.body.error.codigo).toBe('NAO_AUTENTICADO')
  })
})
