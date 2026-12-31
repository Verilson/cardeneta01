
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Cadastro from './pages/cadastro'

// Página inicial provisória do projecto.
function Inicio() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center gap-4 px-4 py-8 text-slate-900">
      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
        Caderneta Digital do Coordenador de Turno
      </h1>

      <p className="text-base text-slate-600">
        Bem-vindo à Caderneta Digital.
      </p>
    </main>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />

        {/* Redirecciona endereços desconhecidos para o Login. */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
