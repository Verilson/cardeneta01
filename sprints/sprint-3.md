# Sprint 3 - Autenticação, Turmas e Alunos

## 1\. Identificação

* **Projecto:** Caderneta Digital do Coordenador de Turno
* **Data de início:** 28/12/2026
* **Data de término:** 31/12/2026
* **Scrum Master:** Derick Luvumbo
* **Product Owner:** Olávio da Silva
* **Developers:** Derick Luvumbo, Olávio da Silva e Verilson Caninole

## 2\. Objectivo da Sprint

Implementar as funcionalidades de autenticação de utilizadores e gestão de turmas e alunos, garantindo a preparação do ambiente de desenvolvimento, a integração com a base de dados PostgreSQL e o funcionamento das principais funcionalidades previstas.

## 3\. Issues seleccionadas

* [ ] **Issue #1 — Implementar autenticação de utilizadores.**
* [ ] **Issue #2 — Implementar gestão de turmas e alunos.**

## 4\. Planeamento da Sprint

A equipa irá desenvolver as funcionalidades de autenticação e gestão de turmas e alunos, distribuindo as actividades através das sub-issues associadas às Issues seleccionadas.

### 4.1. Sub-issues da Issue #1 — Implementar autenticação de utilizadores

|Sub-issue|Responsável|
|-|-|
|Configurar Prisma e ligação à base de dados|Todos|
|Implementar serviço de autenticação|Verilson Caninole|
|Criar rotas de autenticação|Derick Luvumbo|
|Implementar controlo de acesso por perfil|Olávio da Silva|
|Desenvolver interface de login|Olávio da Silva|
|Integrar e testar autenticação|Todos|

**Nota:** A configuração do Prisma será realizada individualmente por cada Developer no seu próprio computador, utilizando a mesma estrutura e configuração do projecto.

### 4.2. Sub-issues da Issue #2 — Implementar gestão de turmas e alunos

As sub-issues e os respectivos responsáveis serão registados de acordo com a distribuição definida pela equipa no GitHub.

## 5\. Daily Scrum

|Data|O que foi realizado?|O que será realizado?|Impedimentos|
|-|-|-|-|
|28/12/2026|A preencher|A preencher|A preencher|
|29/12/2026|A preencher|A preencher|A preencher|
|30/12/2026|Configurei o Prisma e o PostgreSQL localmente, criei a migração inicial, o seed fictício e o campo "estado" no utilizador (PR #36). Também criei as rotas de autenticação, implementei a validação com Zod, configurei a sessão com o atributo HttpOnly e realizei alguns testes no PostgreSQL (PR #37).|Vou rever e integrar os PRs #36 e #37 com o Verilson e o Olávio. Apoiar nos testes de integração e avançar para US02/US03.|O repositório ainda está privado e falta atribuir responsáveis às issues #2, #3, #4, #5 e #9.|
|31/12/2026|Olávio: concluí o backend da #3 (registar, listar e consultar ocorrências, PR #40, já na main) e da #4 (registar e consultar medidas, com testes), estando esta última a aguardar revisão.|Abrir ou acompanhar o PR da #4, solicitar revisão e avançar para o frontend das issues #3 e #4.|Falta desenvolver a interface das duas issues e obter a revisão do PR da #4.|

## 6\. Sprint Review

A Sprint Review será realizada no final da Sprint, com o objectivo de apresentar e avaliar o incremento desenvolvido pela equipa, verificar o cumprimento do objectivo e recolher feedback do Product Owner.

### 6.1. Funcionalidades previstas para apresentação

* Configuração do Prisma e ligação à base de dados PostgreSQL.
* Implementação do serviço de autenticação.
* Criação das rotas de autenticação.
* Implementação do controlo de acesso por perfil.
* Desenvolvimento da interface de login.
* Funcionalidades de gestão de turmas e alunos.

### 6.2. Resultados da Sprint Review

* **Funcionalidades concluídas:** A preencher após a demonstração.
* **Funcionalidades não concluídas:** A preencher.
* **Feedback do Product Owner:** A preencher.
* **Alterações ou novas necessidades identificadas:** A preencher.
* **Decisões tomadas:** A preencher.

## 7\. Sprint Retrospective

A Sprint Retrospective será realizada depois da Sprint Review, com o objectivo de analisar a forma como a equipa trabalhou, identificar dificuldades e definir melhorias para as próximas Sprints.

### 7.1. Análise da equipa

|Aspecto|Registo|
|-|-|
|O que correu bem?|A preencher pela equipa.|
|O que não correu bem?|A preencher pela equipa.|
|Que dificuldades encontrámos?|A preencher pela equipa.|
|O que podemos melhorar?|A preencher pela equipa.|

### 7.2. Plano de melhoria

|Acção de melhoria|Responsável|Prazo|
|-|-|-|
|A definir pela equipa|A definir|A definir|

## 8\. Contribuições dos membros

|Membro|Contribuições|
|-|-|
|Derick Luvumbo|Configuração do Prisma, criação das rotas de autenticação e participação na integração e nos testes.|
|Olávio da Silva|Configuração do Prisma, implementação do controlo de acesso por perfil, desenvolvimento da interface de login e participação na integração e nos testes.|
|Verilson Caninole|Configuração do Prisma, implementação do serviço de autenticação e participação na integração e nos testes.|

*As contribuições serão actualizadas de acordo com o trabalho efectivamente realizado por cada membro.*

## 9\. Revisão de código

A preencher com o registo das revisões de código realizadas entre os membros da equipa.

|Pull Request|Autor|Revisor|Resultado|
|-|-|-|-|
|A preencher|A preencher|A preencher|A preencher|

## 10\. Métricas Kanban

* **WIP máximo:** A preencher.
* **Throughput:** A preencher.
* **Idade do item mais antigo em curso:** A preencher.
* **Tempo de ciclo das Issues:** A preencher.

## 11\. Responsabilidades dos membros na Sprint 3

**Derick Luvumbo — Scrum Master e Developer**

* Configurar o Prisma e a ligação à base de dados no seu computador.
* Criar as rotas de autenticação.
* Participar na integração e nos testes do sistema.
* Coordenar as actividades da equipa durante a Sprint.

**Olávio da Silva — Product Owner e Developer**

* Configurar o Prisma e a ligação à base de dados no seu computador.
* Implementar o controlo de acesso por perfil.
* Desenvolver a interface de login.
* Participar na integração e nos testes do sistema.
* Acompanhar os requisitos e avaliar o incremento na Sprint Review.

**Verilson Caninole — Developer**

* Configurar o Prisma e a ligação à base de dados no seu computador.
* Implementar o serviço de autenticação.
* Participar na integração e nos testes do sistema.

**Nota:** A configuração do Prisma e a integração e os testes são responsabilidades colectivas. Cada membro deve contribuir para o objectivo da Sprint, respeitando a distribuição das actividades acordada pela equipa.