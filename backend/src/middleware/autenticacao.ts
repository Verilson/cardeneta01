import type { Perfil } from '@prisma/client'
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

export function exigirPerfil(...perfis: Perfil[]) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const perfil = req.session.utilizador?.perfil
    if (!perfil || !perfis.includes(perfil)) {
      next(new ErroApp(403, 'SEM_PERMISSAO', 'O seu perfil não permite esta operação.'))
      return
    }
    next()
  }
}
