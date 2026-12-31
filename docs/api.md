# Contrato da API: Caderneta Digital

Contrato partilhado entre backend e frontend para permitir desenvolvimento em paralelo. Alinhado com [arquitectura.md](./arquitectura.md), [requisitos.md](./requisitos.md) e [schema.prisma](../backend/prisma/schema.prisma).

> Todos os exemplos deste documento usam **dados fictícios** (Lei n.º 22/11).

## 1. Convenções gerais

- **Base URL:** `/api/v1` (em desenvolvimento, o Vite reencaminha `/api` para `http://localhost:3000`).
- **Formato:** `Content-Type: application/json`.
- **Datas:** ISO 8601 em UTC (ex.: `"2026-12-29T10:30:00.000Z"` ou `"2026-12-29"` para filtros de data).
- **Autenticação:** cookie de sessão `HttpOnly` (`express-session`). Todas as rotas protegidas devolvem `401` sem sessão válida.
- **Autorização (RBAC):** validada **sempre no servidor**. Perfil sem permissão devolve `403`.
- **Perfis (`Perfil`):** `ADMIN`, `COORDENADOR`, `DIRECCAO`.
- **Envelope de sucesso:** `{ "data": ... }` (listas paginadas incluem `meta`).
- **Envelope de erro:** `{ "error": { "codigo": "...", "mensagem": "..." } }`.

### Códigos de estado e erro

| HTTP | `error.codigo` típico | Quando acontece |
|---|---|---|
| `400` | `JSON_INVALIDO` | Corpo do pedido não é JSON válido |
| `401` | `NAO_AUTENTICADO` | Sem sessão activa |
| `403` | `SEM_PERMISSAO` | Perfil autenticado sem acesso ao recurso |
| `404` | `NAO_ENCONTRADO` | Rota ou registo inexistente |
| `409` | `DUPLICADO` | Conflito de chave única (e-mail, código de turma, número de processo) |
| `422` | `DADOS_INVALIDOS` / `REGRA_NEGOCIO` | Falha de validação Zod ou violação de RN01–RN05 |
| `500` | `ERRO_INTERNO` | Erro inesperado (sem expor stack trace nem dados pessoais) |

### Enums (`schema.prisma`)

- `Perfil`: `ADMIN` | `COORDENADOR` | `DIRECCAO`
- `EstadoAluno`: `ACTIVO` | `TRANSFERIDO` | `DESISTENTE`
- `EstadoMedida`: `PENDENTE` | `EM_CUMPRIMENTO` | `CUMPRIDA` | `NAO_CUMPRIDA`
- `PapelParticipante`: `TESTEMUNHA` | `INTERVENIENTE`
- `TipoParticipante`: `ALUNO` | `PROFESSOR` | `FUNCIONARIO` | `OUTRO`

---

## 2. Saúde da API

### `GET /api/v1/saude`
- **Acesso:** Público
- **Resposta `200`:**
```json
{
  "data": {
    "estado": "ok",
    "timestamp": "2026-12-29T10:30:00.000Z"
  }
}
```

---

## 3. Autenticação (US01 · RF01, RF02)

### `POST /api/v1/auth/login`
- **Acesso:** Público
- **Corpo:**
```json
{
  "email": "coordenador@escola-exemplo.ao",
  "password": "PasswordFicticia123!"
}
```
- **Resposta `200`** (define cookie `HttpOnly`):
```json
{
  "data": {
    "id": 2,
    "nome": "Ana Ferreira",
    "email": "coordenador@escola-exemplo.ao",
    "perfil": "COORDENADOR"
  }
}
```
- **Erros:** `401` (`CREDENCIAIS_INVALIDAS`) com mensagem clara; `422` se campos inválidos. **Nunca** devolve `passwordHash`.

### `POST /api/v1/auth/logout`
- **Acesso:** Autenticado
- **Resposta `200`:** `{ "data": { "mensagem": "Sessão terminada com sucesso." } }` (limpa o cookie).

### `GET /api/v1/auth/me`
- **Acesso:** Autenticado
- **Resposta `200`:** mesmo objecto de utilizador do login (sem `passwordHash`).
- **Erro:** `401` se não houver sessão válida (usado pelo frontend ao recarregar a página).

---

## 4. Contas de utilizador (US02 · RF03)

### `GET /api/v1/utilizadores`
- **Acesso:** `ADMIN`
- **Resposta `200`:** lista de `{ id, nome, email, perfil }` (sem `passwordHash`).

### `POST /api/v1/utilizadores`
- **Acesso:** `ADMIN`
- **Corpo:**
```json
{
  "nome": "Carlos Mendes",
  "email": "direccao@escola-exemplo.ao",
  "password": "PasswordFicticia123!",
  "perfil": "DIRECCAO"
}
```
- **Resposta `201`:** `{ "data": { "id": 3, "nome": "...", "email": "...", "perfil": "DIRECCAO" } }`.
- **Erros:** `403` para não-`ADMIN`; `409` se e-mail já existir; `422` se dados inválidos.

---

## 5. Turnos, cursos, classes e turmas (US03 · RF04)

### Catálogos auxiliares (`Turno`, `Curso`, `Classe`)
- `GET /api/v1/turnos` · `POST /api/v1/turnos` (`{ "nome": "Manhã" }`)
- `GET /api/v1/cursos` · `POST /api/v1/cursos` (`{ "nome": "Informática de Gestão" }`)
- `GET /api/v1/classes` · `POST /api/v1/classes` (`{ "nome": "11.ª Classe" }`)
- **Acesso:** `GET` → `ADMIN`, `COORDENADOR`, `DIRECCAO` | `POST` → apenas `ADMIN` (`403` nos restantes).
- **Erros:** `409` se `nome` duplicado; `422` se vazio.

### `GET /api/v1/turmas`
- **Acesso:** `ADMIN`, `COORDENADOR`, `DIRECCAO`
- **Query opcional:** `anoLectivo`, `turnoId`, `cursoId`, `classeId`.
- **Resposta `200`:**
```json
{
  "data": [
    {
      "id": 1,
      "codigo": "IG-11A",
      "anoLectivo": "2026/2027",
      "turno": { "id": 1, "nome": "Manhã" },
      "curso": { "id": 1, "nome": "Informática de Gestão" },
      "classe": { "id": 2, "nome": "11.ª Classe" }
    }
  ]
}
```

### `POST /api/v1/turmas`
- **Acesso:** `ADMIN`
- **Corpo:**
```json
{
  "codigo": "IG-11A",
  "anoLectivo": "2026/2027",
  "turnoId": 1,
  "cursoId": 1,
  "classeId": 2
}
```
- **Resposta `201`:** turma criada.
- **Erros:** `403` para não-`ADMIN`; `409` se `codigo` repetido; `422` se campos inválidos ou referências inexistentes.

### `PATCH /api/v1/turmas/:id`
- **Acesso:** `ADMIN`
- **Corpo:** subconjunto de `{ codigo, anoLectivo, turnoId, cursoId, classeId }`.
- **Resposta `200`:** turma actualizada. **Erros:** `404`, `409`, `422`.

---

## 6. Alunos e pesquisa (US04, US05 · RF05, RF06)

### `GET /api/v1/alunos`
- **Acesso:** `COORDENADOR` *(a `DIRECCAO` não vê dados pessoais dos alunos — `403`)*
- **Query:**
  - `q` (opcional): pesquisa por `nome` ou `numeroProcesso` (case-insensitive)
  - `turmaId` (opcional): filtra por turma
  - `estado` (opcional): `ACTIVO` | `TRANSFERIDO` | `DESISTENTE`
  - `pagina` (default `1`) e `limite` (default `20`, máx. `100`)
- **Resposta `200`:**
```json
{
  "data": [
    {
      "id": 10,
      "numeroProcesso": "PROC-2026-001",
      "nome": "Beatriz Silva",
      "estado": "ACTIVO",
      "turma": { "id": 1, "codigo": "IG-11A" }
    }
  ],
  "meta": {
    "pagina": 1,
    "limite": 20,
    "total": 45,
    "totalPaginas": 3
  }
}
```

### `GET /api/v1/alunos/:id`
- **Acesso:** `COORDENADOR`
- **Resposta `200`:** dados do aluno + `turma` (+ `encarregados` quando US11 estiver implementada).
- **Erros:** `404`.

### `POST /api/v1/alunos`
- **Acesso:** `COORDENADOR`
- **Corpo:**
```json
{
  "numeroProcesso": "PROC-2026-001",
  "nome": "Beatriz Silva",
  "turmaId": 1,
  "estado": "ACTIVO"
}
```
- **Resposta `201`:** aluno criado (`estado` por omissão `ACTIVO`).
- **Erros:** `409` se `numeroProcesso` duplicado; `422` se `turmaId` inexistente ou campos inválidos.

### `PATCH /api/v1/alunos/:id`
- **Acesso:** `COORDENADOR`
- **Corpo:** subconjunto de `{ numeroProcesso, nome, turmaId, estado }`.
- **Resposta `200`:** aluno actualizado. **Erros:** `404`, `409`, `422`.

---

## 7. Ocorrências, participantes e anulação (US06, US07 · RF07–RF11)

> **Regras:** **RN01** (pelo menos 1 aluno; `dataHora` não futura) · **RN02** (alunos podem ser de turmas diferentes) · **RN04** (ocorrências **não se apagam**, anulam-se com motivo; não existe `DELETE /ocorrencias/:id`).

### `GET /api/v1/tipos-ocorrencia` · `POST /api/v1/tipos-ocorrencia`
- **Acesso:** `GET` → `ADMIN`, `COORDENADOR` | `POST` → `ADMIN` (ou `COORDENADOR`, se acordado pela equipa).
- **Corpo (`POST`):** `{ "nome": "Indisciplina" }`.

### `GET /api/v1/ocorrencias`
- **Acesso:** `COORDENADOR`
- **Query opcional:** `turmaId`, `alunoId`, `tipoId`, `anulada` (`true`/`false`), `de`, `ate`, `pagina`, `limite`.
- **Resposta `200`:** lista paginada (`data` + `meta`), ordenada de `dataHora` mais recente para mais antiga, incluindo `tipo`, `alunos` (com `turma`), `anuladaEm` e `motivoAnulacao`.

### `GET /api/v1/ocorrencias/:id`
- **Acesso:** `COORDENADOR`
- **Resposta `200`:** ocorrência completa com `tipo`, `criadoPor` (`{ id, nome }`), `alunos`, `participantes` e `medidas`.
- **Erro:** `404`.

### `POST /api/v1/ocorrencias`
- **Acesso:** `COORDENADOR`
- **Corpo:**
```json
{
  "dataHora": "2026-12-29T10:15:00.000Z",
  "local": "Pátio principal",
  "tipoId": 1,
  "descricao": "Discussão durante o intervalo entre três alunos.",
  "alunoIds": [10, 14, 22],
  "participantes": [
    { "nome": "Prof. João Costa", "tipo": "PROFESSOR", "papel": "TESTEMUNHA" },
    { "nome": "Maria Lopes", "tipo": "FUNCIONARIO", "papel": "TESTEMUNHA" }
  ]
}
```
- **Comportamento:** executado numa **transacção Prisma** (cria `Ocorrencia`, ligações `OcorrenciaAluno` e eventuais `Participante`). IDs repetidos em `alunoIds` devem ser rejeitados ou deduplicados.
- **Resposta `201`:** ocorrência criada.
- **Erros:** `422` se `alunoIds` vazio (RN01), se `dataHora` estiver no futuro (RN01), se algum aluno ou `tipoId` não existir.

### `POST /api/v1/ocorrencias/:id/participantes` (US07 · RF10)
- **Acesso:** `COORDENADOR`
- **Corpo:**
```json
{
  "nome": "Prof. João Costa",
  "tipo": "PROFESSOR",
  "papel": "TESTEMUNHA"
}
```
- **Resposta `201`:** participante adicionado. **Erros:** `404` se ocorrência inexistente; `422` se ocorrência anulada ou dados inválidos.

### `POST /api/v1/ocorrencias/:id/anular` (US07 · RF11 · RN04)
- **Acesso:** `COORDENADOR`
- **Corpo:**
```json
{
  "motivoAnulacao": "Registo criado em duplicado por engano."
}
```
- **Comportamento:** preenche `anuladaEm = now()` e `motivoAnulacao`. O registo **continua visível** nas listagens e no histórico, marcado como anulado.
- **Resposta `200`:** ocorrência actualizada.
- **Erros:** `404`; `422` se `motivoAnulacao` vazio/ausente ou se ocorrência já estiver anulada.

---

## 8. Medidas e estados (US08, US09 · RF12, RF13)

> **Regras:** **RN03** (só se aplica medida a um aluno que pertença à ocorrência) · **RN05** (`CUMPRIDA` e `NAO_CUMPRIDA` são estados finais e não mudam mais).

### `POST /api/v1/ocorrencias/:ocorrenciaId/medidas` (US08 · RF12)
- **Acesso:** `COORDENADOR`
- **Corpo:**
```json
{
  "alunoId": 10,
  "descricao": "Advertência verbal registada em acta.",
  "prazo": "2027-01-05T23:59:59.000Z"
}
```
- **Comportamento:** cria `Medida` com `estado = "PENDENTE"` e `dataAplicacao = now()`.
- **Resposta `201`:** medida criada.
- **Erros:**
  - `404` se ocorrência inexistente.
  - `422` se o aluno não estiver em `OcorrenciaAluno` desta ocorrência (RN03).
  - `422` se `prazo` for anterior a `dataAplicacao` (US08).
  - `422` se a ocorrência estiver anulada.

### `GET /api/v1/ocorrencias/:ocorrenciaId/medidas` (US08 · RF12)
- **Acesso:** `COORDENADOR`
- **Resposta `200`:** `{ "data": [ ... ] }` com as medidas da ocorrência, da mais recente para a mais antiga (lista vazia se não houver).
- **Erro:** `404` se ocorrência inexistente.

### `PATCH /api/v1/medidas/:id/estado` (US09 · RF13)
- **Acesso:** `COORDENADOR`
- **Corpo:**
```json
{
  "estado": "EM_CUMPRIMENTO"
}
```
- **Transições permitidas:**
  - `PENDENTE` → `EM_CUMPRIMENTO` | `CUMPRIDA` | `NAO_CUMPRIDA`
  - `EM_CUMPRIMENTO` → `CUMPRIDA` | `NAO_CUMPRIDA`
  - `CUMPRIDA` → *(nenhuma — estado final, RN05)*
  - `NAO_CUMPRIDA` → *(nenhuma — estado final, RN05)*
- **Resposta `200`:** medida actualizada.
- **Erros:** `404`; `422` para transição inválida ou alteração a partir de estado final (RN05).

---

## 9. Histórico do aluno (US10 · RF14)

### `GET /api/v1/alunos/:id/historico`
- **Acesso:** `COORDENADOR`
- **Comportamento:** junta ocorrências (incluindo anuladas, claramente marcadas), medidas e contactos com encarregados numa **única lista cronológica**, da mais recente para a mais antiga.
- **Resposta `200`:**
```json
{
  "data": {
    "aluno": {
      "id": 10,
      "numeroProcesso": "PROC-2026-001",
      "nome": "Beatriz Silva",
      "estado": "ACTIVO",
      "turma": { "id": 1, "codigo": "IG-11A" }
    },
    "eventos": [
      {
        "tipo": "MEDIDA",
        "data": "2026-12-30T09:00:00.000Z",
        "resumo": "Advertência verbal registada em acta.",
        "estado": "PENDENTE",
        "ocorrenciaId": 5
      },
      {
        "tipo": "OCORRENCIA",
        "data": "2026-12-29T10:15:00.000Z",
        "resumo": "Discussão durante o intervalo entre três alunos.",
        "local": "Pátio principal",
        "anulada": false,
        "anuladaEm": null,
        "motivoAnulacao": null,
        "ocorrenciaId": 5
      }
    ]
  }
}
```
- **Erro:** `404` se aluno inexistente.

---

## 10. Fora do MVP obrigatório (P2 — implementar se houver tempo)

### Encarregados e contactos (US11 · RF15, RF16)
- **Acesso:** `COORDENADOR` *(telefones nunca vão para os logs — RNF09)*
- `GET /api/v1/encarregados` · `POST /api/v1/encarregados` (`{ nome, telefone }`)
- `POST /api/v1/alunos/:id/encarregados` (`{ encarregadoId, parentesco }`)
- `POST /api/v1/alunos/:id/contactos` (`{ encarregadoId, data, meio, resumo }`)

### Relatório por turma (US12 · RF17)
- `GET /api/v1/relatorios/turmas?de=2026-10-01&ate=2026-12-31`
- **Acesso:** `DIRECCAO`, `COORDENADOR`
- **Privacidade:** devolve **apenas totais agregados** por turma e medidas por estado, **sem nomes nem números de processo dos alunos**.
- **Resposta `200`:**
```json
{
  "data": {
    "periodo": { "de": "2026-10-01", "ate": "2026-12-31" },
    "ocorrenciasPorTurma": [
      { "turmaId": 1, "codigo": "IG-11A", "total": 4 }
    ],
    "medidasPorEstado": {
      "PENDENTE": 2,
      "EM_CUMPRIMENTO": 1,
      "CUMPRIDA": 3,
      "NAO_CUMPRIDA": 0
    }
  }
}
```

---

## 11. Notas de integração para o frontend

- Chamar sempre `/api/v1/...` (caminho relativo) para aproveitar o proxy do Vite e enviar o cookie de sessão na mesma origem.
- Usar `credentials: 'include'` nos pedidos `fetch` se o frontend e a API forem testados em origens distintas.
- Tratar `401` redirecionando para `/login` e mostrar `error.mensagem` directamente ao utilizador (RNF06).

