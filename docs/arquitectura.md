# Arquitectura geral: Caderneta Digital

Issue #16 · Rascunho para a equipa validar

## 1. Visão geral

A Caderneta Digital é um monólito em três camadas, no mesmo repositório: uma aplicação web (frontend), uma API (backend) e uma base de dados relacional. Frontend e backend usam TypeScript.

```mermaid
flowchart LR
    U[Utilizador<br/>computador ou telemóvel] --> F[Frontend<br/>React + Vite + Tailwind]
    F -->|HTTP JSON<br/>/api/v1| B[Backend<br/>Express + TypeScript]
    B -->|Prisma Client| D[(PostgreSQL)]
```

| Camada | Tecnologia | Responsabilidade |
|---|---|---|
| Frontend | React, TypeScript, Vite, Tailwind, React Router | Páginas, formulários, menu por perfil |
| Backend | Node.js, Express, TypeScript, Zod | Regras de negócio, autenticação, permissões |
| Base de dados | PostgreSQL, Prisma | Persistência, migrações, seed |

## 2. Estrutura do frontend

```
frontend/src/
├── pages/        # uma página por ecrã (Login, Alunos, Ocorrências, Histórico)
├── components/   # formulários, tabelas, selector de alunos
├── services/     # funções que chamam a API (fetch)
├── types/        # tipos partilhados com as respostas da API
└── App.tsx       # rotas e protecção por perfil
```

O frontend nunca fala com a base de dados. Esconder um botão por perfil é só conforto: quem decide as permissões é o backend.

## 3. Estrutura do backend

```
backend/src/
├── routes/       # define os caminhos e o perfil exigido
├── controllers/  # lê o pedido e devolve a resposta
├── services/     # regras de negócio (RN01 a RN05)
├── middleware/   # sessão, perfil, tratamento de erros
├── schemas/      # validação com Zod
└── server.ts
backend/prisma/   # schema.prisma, migrações, seed
backend/tests/    # Vitest e Supertest
```

Cada pedido percorre a mesma cadeia: rota, middleware de sessão e perfil, validação Zod, controlador, serviço, Prisma. As regras de negócio vivem só nos serviços, para serem testadas sem HTTP.

## 4. Camada de base de dados

- O modelo está em `backend/prisma/schema.prisma` e as alterações fazem-se por migrações (`prisma migrate dev`).
- A chave composta de `OcorrenciaAluno` garante que só se aplica medida a um aluno que esteja na ocorrência (RN03).
- O seed cria turnos, cursos, classes, tipos de ocorrência, utilizadores dos três perfis e alunos fictícios.
- A ligação usa a variável `DATABASE_URL`, definida no `.env` de cada computador e nunca enviada para o Git.

## 5. Comunicação entre as camadas

| Ligação | Como |
|---|---|
| Frontend para backend | HTTP com JSON em `/api/v1`; em desenvolvimento, o Vite reencaminha `/api` para a porta 3000 |
| Autenticação | Cookie de sessão HttpOnly, enviado automaticamente pelo navegador |
| Backend para base de dados | Prisma Client, com transacção ao registar uma ocorrência com vários alunos |

Respostas com sucesso: `{ "data": ... }`. Respostas com erro: `{ "error": { "codigo": "...", "mensagem": "..." } }`, com a mensagem a explicar como corrigir.

| Código | Quando |
|---|---|
| 401 | Sem sessão |
| 403 | Perfil sem permissão |
| 409 | Duplicado (e-mail, número de processo) |
| 422 | Dados inválidos ou regra de negócio violada |

### Exemplo: registar uma ocorrência

```mermaid
sequenceDiagram
    participant C as Coordenador
    participant F as Frontend
    participant B as Backend
    participant D as PostgreSQL
    C->>F: Preenche o formulário e escolhe 3 alunos
    F->>B: POST /api/v1/ocorrencias
    B->>B: Valida a sessão, o perfil e os dados (Zod)
    B->>B: Aplica RN01 e RN02
    B->>D: Transacção: ocorrência e ligações aos alunos
    D-->>B: Registos criados
    B-->>F: 201 com a ocorrência
    F-->>C: Mostra a ocorrência no histórico
```

## 6. Decisões

| Decisão | Motivo |
|---|---|
| Monólito num só repositório | Equipa de três, prazo curto, uma só execução local |
| TypeScript nas duas pontas | Todos partilham a mesma linguagem e os mesmos tipos |
| Sessão em cookie HttpOnly | O JavaScript da página não consegue ler o cookie |
| Permissões no servidor | O menu pode ser contornado, a API não |
| PostgreSQL com Prisma | Dados relacionais e migrações versionadas no Git |

## 7. Limitações conhecidas

- As sessões ficam em memória no servidor e perdem-se ao reiniciá-lo; basta voltar a entrar.
- A publicação online é opcional e não está desenhada nesta versão.
- Notificações e agendamento de reuniões ficam fora da arquitectura actual.
