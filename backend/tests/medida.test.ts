import { Perfil } from '@prisma/client'
import request from 'supertest'
import { beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('../src/services/auth.service', () => ({
  autenticarUtilizador: vi.fn(),
  obterUtilizadorPorId: vi.fn(),
}))
vi.mock('../src/services/medida.service', () => ({
  registarMedida: vi.fn(),
  listarMedidas: vi.fn(),
}))

import { app } from '../src/app'
import { autenticarUtilizador } from '../src/services/auth.service'
import { listarMedidas, registarMedida } from '../src/services/medida.service'

const rota = '/api/v1/ocorrencias/5/medidas'

const valida = {
  alunoId: 1,
  descricao: 'Advertência verbal registada em acta.',
}

async function entrar(perfil: Perfil) {
  vi.mocked(autenticarUtilizador).mockResolvedValueOnce({
    id: 2,
    nome: 'Utilizador Fictício',
    email: 'teste@escola-exemplo.ao',
    perfil,
  })
  const agente = request.agent(app)
  await agente
    .post('/api/v1/auth/login')
    .send({ email: 'teste@escola-exemplo.ao', password: 'ficticia' })
  return agente
}

describe('Medidas (/api/v1/ocorrencias/:ocorrenciaId/medidas)', () => {
  beforeEach(() => vi.clearAllMocks())

  it('sem sessão devolve 401', async () => {
    const res = await request(app).post(rota).send(valida)
    expect(res.status).toBe(401)
  })

  it('outro perfil devolve 403', async () => {
    const agente = await entrar(Perfil.DIRECCAO)
    const res = await agente.post(rota).send(valida)
    expect(res.status).toBe(403)
  })

  it.each([
    ['sem aluno', { alunoId: undefined }],
    ['sem descrição', { descricao: ' ' }],
    ['com prazo mal formatado', { prazo: '2027-01-05' }],
  ])('recusa medida %s', async (_caso, alteracao) => {
    const agente = await entrar(Perfil.COORDENADOR)
    const res = await agente.post(rota).send({ ...valida, ...alteracao })
    expect(res.status).toBe(422)
    expect(registarMedida).not.toHaveBeenCalled()
  })

  it('coordenador regista uma medida', async () => {
    vi.mocked(registarMedida).mockResolvedValueOnce({ id: 1 } as never)
    const agente = await entrar(Perfil.COORDENADOR)
    const res = await agente.post(rota).send(valida)
    expect(res.status).toBe(201)
    expect(registarMedida).toHaveBeenCalledWith(5, valida)
  })

  it('coordenador consulta as medidas', async () => {
    vi.mocked(listarMedidas).mockResolvedValueOnce([])
    const agente = await entrar(Perfil.COORDENADOR)
    const res = await agente.get(rota)
    expect(res.status).toBe(200)
    expect(res.body).toEqual({ data: [] })
    expect(listarMedidas).toHaveBeenCalledWith(5)
  })
})