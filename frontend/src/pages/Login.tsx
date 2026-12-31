
import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'

// Utiliza o proxy configurado no Vite.
const API_URL = '/api/v1'

type RespostaLogin = {
  data?: {
    perfil: string
  }
  error?: {
    mensagem?: string
  }
}

export default function Login() {
  const navegar = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [erro, setErro] = useState('')
  const [aEntrar, setAEntrar] = useState(false)

  // Envia as credenciais e inicia a sessão.
  async function iniciarSessao(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setErro('')
    setAEntrar(true)

    try {
      const resposta = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        // Permite guardar e enviar o cookie da sessão.
        credentials: 'include',
        body: JSON.stringify({ email, password }),
      })

      const dados: RespostaLogin = await resposta.json()

      if (!resposta.ok) {
        throw new Error(
          dados.error?.mensagem ?? 'Não foi possível iniciar sessão.',
        )
      }

      // Encaminha o administrador para a gestão de utilizadores.
      if (dados.data?.perfil === 'ADMIN') {
        navegar('/cadastro')
      } else {
        navegar('/')
      }
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : 'Erro ao contactar o servidor.',
      )
    } finally {
      setAEntrar(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-8">
      <section className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-2 text-2xl font-bold text-slate-900">
          Iniciar sessão
        </h1>

        <p className="mb-6 text-sm text-slate-600">
          Introduza os seus dados para aceder à Caderneta Digital.
        </p>

        <form onSubmit={iniciarSessao} className="space-y-5">
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium">
              E-mail
            </label>

            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="exemplo@email.com"
              required
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-600"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-medium">
              Palavra-passe
            </label>

            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Introduza a palavra-passe"
              required
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-600"
            />
          </div>

          {erro && (
            <p role="alert" className="text-sm text-red-600">
              {erro}
            </p>
          )}

          <button
            type="submit"
            disabled={aEntrar}
            className="w-full rounded-lg bg-blue-700 px-4 py-3 font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {aEntrar ? 'A entrar...' : 'Entrar'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          A criação de contas é feita pelo administrador.
        </p>
      </section>
    </main>
  )
}
