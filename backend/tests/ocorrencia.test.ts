import { Perfil } from '@prisma/client'
import request from 'supertest'
import { beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('../src/services/auth.service', () => ({
  autenticarUtilizador: vi.fn(),
  obterUtilizadorPorId: vi.fn(),
}))
vi.mock('../src/services/ocorrencia.service', () => ({
  criarOcorrencia: vi.fn(),
  listarOcorrencias: vi.fn(),
  obterOcorrencia: vi.fn(),
  listarTipos: vi.fn(),
}))

import { app } from '../src/app'
import { autenticarUtilizador } from '../src/services/auth.service'
import { criarOcorrencia } from '../src/services/ocorrencia.service'

const valida = {
  dataHora: '2026-12-29T10:15:00.000Z',
  local: 'Pátio',
  tipoId: 1,
  descricao: 'Discussão no intervalo.',
  alunoIds: [1, 3],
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

describe('Ocorrências (/api/v1/ocorrencias)', () => {
  beforeEach(() => vi.clearAllMocks())

  it('sem sessão devolve 401', async () => {
    const res = await request(app).post('/api/v1/ocorrencias').send(valida)
    expect(res.status).toBe(401)
  })

  it('outro perfil devolve 403', async () => {
    const agente = await entrar(Perfil.DIRECCAO)
    const res = await agente.post('/api/v1/ocorrencias').send(valida)
    expect(res.status).toBe(403)
  })

  it.each([
    ['sem alunos', { alunoIds: [] }],
    ['com data futura', { dataHora: '2999-01-01T00:00:00.000Z' }],
    ['sem descrição', { descricao: ' ' }],
  ])('recusa ocorrência %s', async (_caso, alteracao) => {
    const agente = await entrar(Perfil.COORDENADOR)
    const res = await agente.post('/api/v1/ocorrencias').send({ ...valida, ...alteracao })
    expect(res.status).toBe(422)
    expect(criarOcorrencia).not.toHaveBeenCalled()
  })

  it('coordenador regista uma ocorrência com vários alunos', async () => {
    vi.mocked(criarOcorrencia).mockResolvedValueOnce({ id: 1 } as never)
    const agente = await entrar(Perfil.COORDENADOR)
    const res = await agente.post('/api/v1/ocorrencias').send(valida)
    expect(res.status).toBe(201)
    expect(criarOcorrencia).toHaveBeenCalledWith(
      expect.objectContaining({ alunoIds: [1, 3] }),
      2,
    )
  })
})
