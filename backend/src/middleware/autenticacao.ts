import type { NextFunction, Request, Response } from 'express'
import { ErroApp } from './erro'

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
