
import type { NextFunction, Request, Response } from 'express'
import { ErroApp } from './erro'

// Verifica se existe uma sessão autenticada.
export function exigirAutenticacao(
  req: Request,
  _res: Response,
  next: NextFunction,
): void {
  if (!req.session?.utilizador) {
    next(
      new ErroApp(
        401,
        'NAO_AUTENTICADO',
        'Inicie sessão para aceder a este recurso.',
      ),
    )
    return
  }

  next()
}

// Verifica se o utilizador autenticado é administrador.
export function exigirAdministrador(
  req: Request,
  _res: Response,
  next: NextFunction,
): void {
  if (req.session?.utilizador?.perfil !== 'ADMIN') {
    next(
      new ErroApp(
        403,
        'ACESSO_NEGADO',
        'Apenas administradores podem criar utilizadores.',
      ),
    )
    return
  }

  next()
}
