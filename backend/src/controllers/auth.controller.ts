import type { NextFunction, Request, Response } from 'express'
import { ErroApp } from '../middleware/erro'
import { loginSchema } from '../schemas/auth.schema'
import {
  autenticarUtilizador,
  obterUtilizadorPorId,
} from '../services/auth.service'

export async function login(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const dados = loginSchema.parse(req.body)
    const utilizador = await autenticarUtilizador(dados.email, dados.password)

    if (!utilizador) {
      throw new ErroApp(
        401,
        'CREDENCIAIS_INVALIDAS',
        'E-mail ou palavra-passe incorrectos. Verifique os dados e tente novamente.',
      )
    }

    await new Promise<void>((resolve, reject) => {
      req.session.regenerate((err) => {
        if (err) {
          reject(err)
          return
        }
        req.session.utilizador = utilizador
        resolve()
      })
    })

    res.status(200).json({ data: utilizador })
  } catch (err) {
    next(err)
  }
}

export async function logout(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    await new Promise<void>((resolve, reject) => {
      req.session.destroy((err) => {
        if (err) {
          reject(err)
          return
        }
        resolve()
      })
    })

    res.clearCookie('connect.sid', {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
    })

    res.status(200).json({
      data: { mensagem: 'Sessão terminada com sucesso.' },
    })
  } catch (err) {
    next(err)
  }
}

export async function me(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const sessao = req.session.utilizador
    if (!sessao) {
      throw new ErroApp(
        401,
        'NAO_AUTENTICADO',
        'Inicie sessão para aceder a este recurso.',
      )
    }

    const utilizador = await obterUtilizadorPorId(sessao.id)
    if (!utilizador) {
      req.session.destroy(() => undefined)
      throw new ErroApp(
        401,
        'NAO_AUTENTICADO',
        'Sessão inválida ou conta inactiva. Inicie sessão novamente.',
      )
    }

    res.status(200).json({ data: utilizador })
  } catch (err) {
    next(err)
  }
}
