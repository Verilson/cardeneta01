import { BrowserRouter, Route, Routes } from 'react-router-dom'

function Inicio() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center gap-4 px-4 py-8 text-slate-900">
      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
        Caderneta Digital do Coordenador de Turno
      </h1>
      <p className="text-base text-slate-600">
        Base React, TypeScript, Vite e Tailwind pronta para o desenvolvimento das páginas.
      </p>
    </main>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Inicio />} />
      </Routes>
    </BrowserRouter>
  )
}

