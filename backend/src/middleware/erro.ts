import type { NextFunction, Request, Response } from 'express'
import { ZodError } from 'zod'

export class ErroApp extends Error {
  public readonly status: number
  public readonly codigo: string

  constructor(status: number, codigo: string, mensagem: string) {
    super(mensagem)
    this.status = status
    this.codigo = codigo
    this.name = 'ErroApp'
  }
}

export function rotaNaoEncontrada(req: Request, res: Response): void {
  res.status(404).json({
    error: {
      codigo: 'NAO_ENCONTRADO',
      mensagem: `Rota ${req.method} ${req.originalUrl} não encontrada. Verifique o endereço da API em /api/v1.`,
    },
  })
}

export function tratadorErros(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (err instanceof ErroApp) {
    res.status(err.status).json({
      error: {
        codigo: err.codigo,
        mensagem: err.message,
      },
    })
    return
  }

  if (err instanceof ZodError) {
    const detalhe = err.issues
      .map((issue) => `${issue.path.join('.') || 'dados'}: ${issue.message}`)
      .join('; ')
    res.status(422).json({
      error: {
        codigo: 'DADOS_INVALIDOS',
        mensagem: `Corrija os campos indicados e tente novamente: ${detalhe}.`,
      },
    })
    return
  }

  if (
    err instanceof SyntaxError &&
    typeof err === 'object' &&
    err !== null &&
    'status' in err &&
    (err as { status?: number }).status === 400
  ) {
    res.status(400).json({
      error: {
        codigo: 'JSON_INVALIDO',
        mensagem: 'O corpo do pedido não contém JSON válido. Verifique a formatação e tente novamente.',
      },
    })
    return
  }

  console.error('Erro interno não tratado')
  res.status(500).json({
    error: {
      codigo: 'ERRO_INTERNO',
      mensagem: 'Ocorreu um erro interno no servidor. Tente novamente mais tarde.',
    },
  })
}

