
import { useEffect, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'

// Utiliza o proxy configurado no Vite.
const API_URL = '/api/v1'

export default function Cadastro() {
  const navegar = useNavigate()

  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [confirmarSenha, setConfirmarSenha] = useState('')
  const [perfil, setPerfil] = useState('COORDENADOR')

  const [erro, setErro] = useState('')
  const [sucesso, setSucesso] = useState('')
  const [aCarregar, setACarregar] = useState(true)
  const [aRegistar, setARegistar] = useState(false)
  const [autorizado, setAutorizado] = useState(false)

  // Confirma se existe uma sessão de administrador.
  useEffect(() => {
    async function verificarAdministrador() {
      try {
        const resposta = await fetch(`${API_URL}/auth/me`, {
          credentials: 'include',
        })

        if (!resposta.ok) {
          navegar('/login', { replace: true })
          return
        }

        const dados = await resposta.json()

        if (dados.data?.perfil !== 'ADMIN') {
          navegar('/', { replace: true })
          return
        }

        setAutorizado(true)
      } catch {
        navegar('/login', { replace: true })
      } finally {
        setACarregar(false)
      }
    }

    verificarAdministrador()
  }, [navegar])

  // Envia os dados para a rota protegida de criação de utilizadores.
  async function submeterCadastro(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setErro('')
    setSucesso('')

    if (senha !== confirmarSenha) {
      setErro('As palavras-passe não coincidem.')
      return
    }

    setARegistar(true)

    try {
      const resposta = await fetch(`${API_URL}/auth/utilizadores`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          nome,
          email,
          password: senha,
          perfil,
        }),
      })

      const dados = await resposta.json()

      if (!resposta.ok) {
        throw new Error(
          dados.error?.mensagem ?? 'Não foi possível criar o utilizador.',
        )
      }

      setSucesso('Utilizador criado com sucesso!')

      // Limpa os campos depois de criar a conta.
      setNome('')
      setEmail('')
      setSenha('')
      setConfirmarSenha('')
      setPerfil('COORDENADOR')
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : 'Erro ao contactar o servidor.',
      )
    } finally {
      setARegistar(false)
    }
  }

  if (aCarregar) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <p>A verificar permissões...</p>
      </main>
    )
  }

  if (!autorizado) {
    return null
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-950 via-orange-500 to-purple-900 p-6">
      <section className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl">
        <h1 className="mb-6 text-center text-3xl font-bold text-gray-900">
          Criar Conta
        </h1>

        <form onSubmit={submeterCadastro} className="space-y-4">
          <input
            type="text"
            placeholder="Nome de utilizador"
            value={nome}
            onChange={(event) => setNome(event.target.value)}
            className="w-full rounded-lg bg-gray-200 px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-700"
            required
          />

          <input
            type="email"
            placeholder="E-mail"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full rounded-lg bg-gray-200 px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-700"
            required
          />

          <select
            value={perfil}
            onChange={(event) => setPerfil(event.target.value)}
            className="w-full rounded-lg bg-gray-200 px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-700"
            required
          >
            <option value="COORDENADOR">Coordenador</option>
            <option value="DIRECCAO">Direcção</option>
            <option value="ADMIN">Administrador</option>
          </select>

          <input
            type="password"
            placeholder="Palavra-passe"
            value={senha}
            onChange={(event) => setSenha(event.target.value)}
            minLength={8}
            className="w-full rounded-lg bg-gray-200 px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-700"
            required
          />

          <input
            type="password"
            placeholder="Confirmar palavra-passe"
            value={confirmarSenha}
            onChange={(event) => setConfirmarSenha(event.target.value)}
            minLength={8}
            className="w-full rounded-lg bg-gray-200 px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-700"
            required
          />

          {erro && (
            <p role="alert" className="text-sm text-red-600">
              {erro}
            </p>
          )}

          {sucesso && (
            <p role="status" className="text-sm text-green-700">
              {sucesso}
            </p>
          )}

          <button
            type="submit"
            disabled={aRegistar}
            className="w-full rounded-full bg-cyan-800 py-3 text-white transition hover:bg-cyan-900 disabled:opacity-60"
          >
            {aRegistar ? 'A criar conta...' : 'Cadastrar'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          <Link
            to="/"
            className="font-semibold text-cyan-800 hover:underline"
          >
            Voltar à página inicial
          </Link>
        </p>
      </section>
    </main>
  )
}
