# Requisitos: Caderneta Digital do Coordenador de Turno
Feito por Dillan (Scrum Master)
Versão de 22/12/2026

A Caderneta Digital tem 19 requisitos funcionais, 12 não funcionais e 5 regras de negócio, tirados dos 15 pedidos do coordenador e dos três cenários do enunciado. Dezassete requisitos funcionais entram nesta versão e dois ficam para depois. As dúvidas que só o coordenador pode resolver estão na secção 9.

## 1. Âmbito

Aplicação web responsiva, para computador e telemóvel, que centraliza alunos, turmas, ocorrências, medidas e histórico de uma escola de ensino médio técnico-profissional. Todos os dados de teste e de demonstração são fictícios (Lei n.º 22/11, Protecção de Dados Pessoais). O produto mínimo obrigatório tem cinco módulos: autenticação por perfil, turmas e alunos, ocorrências com vários alunos, medidas e histórico do aluno.

## 2. Actores e perfis

| Perfil | Quem é | O que pode fazer |
|---|---|---|
| COORDENADOR | Coordenador de turno, utilizador principal | Alunos, ocorrências, testemunhas, medidas, histórico, encarregados, contactos, relatórios |
| ADMIN | Administrador do sistema | Contas de utilizador, turnos, cursos, classes e turmas |
| DIRECCAO | Direcção da escola | Consultar relatórios e indicadores, sem ver dados pessoais dos alunos |

Actores que não usam o sistema, mas aparecem nos dados: alunos, encarregados de educação, testemunhas (professores, funcionários, outros alunos).

## 3. Pedidos do coordenador e decisão

| Pedido | Decisão | Requisitos | Prioridade |
|---|---|---|---|
| Gerir utilizadores e permissões | Aceite | RF01, RF02, RF03 | P0 |
| Gerir turnos, cursos, classes e turmas | Aceite | RF04 | P0 |
| Registar e consultar alunos | Aceite | RF05, RF06 | P0 |
| Registar e associar encarregados | Aceite, depois do MVP | RF15 | P2 |
| Registar ocorrências escolares | Aceite | RF07, RF09 | P0 |
| Associar vários alunos a uma ocorrência | Aceite | RF08 | P0 |
| Descrever detalhadamente os acontecimentos | Aceite | RF09 | P0 |
| Registar testemunhas e intervenientes | Aceite | RF10 | P1 |
| Registar medidas e decisões | Aceite | RF12 | P0 |
| Acompanhar o cumprimento das medidas | Aceite | RF13 | P1 |
| Registar contactos com encarregados | Aceite, depois do MVP | RF16 | P2 |
| Agendar reuniões | Adiado, fora desta versão | RF18 | P3 |
| Enviar notificações e lembretes | Adiado, fora desta versão | RF19 | P3 |
| Consultar o histórico individual dos alunos | Aceite | RF14 | P0 |
| Gerar relatórios e indicadores | Aceite, versão simples | RF17 | P2 |

Funções propostas pelo grupo: anular ocorrências com motivo, em vez de apagar (RF11), para manter o histórico fiável. Notificações e reuniões ficam fora porque exigem e-mail ou SMS e agenda, o que não cabe no prazo; ficam registadas no backlog.

## 4. Requisitos funcionais

| ID | Requisito | Perfil | Módulo MVP |
|---|---|---|---|
| RF01 | Autenticar com e-mail e palavra-passe | Todos | Sim |
| RF02 | Limitar o acesso a páginas e acções conforme o perfil | Todos | Sim |
| RF03 | Criar e listar contas de utilizador | ADMIN | Sim |
| RF04 | Gerir turnos, cursos, classes e turmas | ADMIN | Sim |
| RF05 | Registar e editar alunos, com turma e estado (activo, transferido, desistente) | COORDENADOR | Sim |
| RF06 | Pesquisar alunos por nome ou número de processo e filtrar por turma | COORDENADOR | Sim |
| RF07 | Registar ocorrência com data, hora, local e tipo | COORDENADOR | Sim |
| RF08 | Associar um ou mais alunos, de turmas diferentes, à mesma ocorrência | COORDENADOR | Sim |
| RF09 | Descrever os acontecimentos em texto | COORDENADOR | Sim |
| RF10 | Registar testemunhas (nome e tipo) e intervenientes | COORDENADOR | Não |
| RF11 | Anular uma ocorrência com motivo obrigatório | COORDENADOR | Não |
| RF12 | Registar medidas aplicadas a um aluno de uma ocorrência | COORDENADOR | Sim |
| RF13 | Actualizar o estado da medida (pendente, em cumprimento, cumprida, não cumprida) | COORDENADOR | Sim |
| RF14 | Consultar o histórico do aluno: ocorrências, medidas e contactos, da mais recente para a mais antiga | COORDENADOR | Sim |
| RF15 | Registar encarregados e associá-los a um ou mais alunos | COORDENADOR | Não |
| RF16 | Registar contactos com encarregados (data, meio, resumo) | COORDENADOR | Não |
| RF17 | Relatório de ocorrências por turma e de medidas por estado, num período | DIRECCAO, COORDENADOR | Não |
| RF18 | Agendar reuniões de acompanhamento | COORDENADOR | Fora desta versão |
| RF19 | Enviar notificações e lembretes | Sistema | Fora desta versão |

## 5. Regras de negócio

- **RN01:** a ocorrência tem pelo menos um aluno e a data não pode ser futura.
- **RN02:** os alunos de uma ocorrência podem ser de turmas diferentes.
- **RN03:** só se aplica medida a um aluno que esteja na ocorrência.
- **RN04:** ocorrências não se apagam, anulam-se com motivo.
- **RN05:** medida cumprida ou não cumprida já não muda de estado.

## 6. Requisitos não funcionais

| ID | Categoria | Requisito |
|---|---|---|
| RNF01 | Segurança | Palavras-passe guardadas com hash (Argon2id), nunca em texto |
| RNF02 | Segurança | Sessão em cookie HttpOnly; rotas protegidas devolvem 401 sem sessão |
| RNF03 | Segurança | Permissões verificadas no servidor (403), não só escondidas no menu |
| RNF04 | Usabilidade | Interface segue as 10 heurísticas de Nielsen |
| RNF05 | Acessibilidade | WCAG 2.2: contraste suficiente, etiquetas em todos os campos, texto alternativo, uso só com teclado |
| RNF06 | Usabilidade | Mensagens de erro explicam como corrigir o problema |
| RNF07 | Responsividade | Funciona no computador e no telemóvel (largura de 390 px) |
| RNF08 | Desempenho | Pesquisa de alunos responde em menos de 2 segundos com 500 alunos |
| RNF09 | Privacidade | Só dados fictícios; telefones e dados pessoais nunca vão para os logs |
| RNF10 | Persistência | Dados em base relacional PostgreSQL, com migrações |
| RNF11 | Qualidade | Regras de negócio com testes automáticos |
| RNF12 | Instalação | Corre localmente a partir do repositório, seguindo o README |

## 7. Histórias de utilizador e critérios de aceitação

| ID | História | Critérios de aceitação | Prior. |
|---|---|---|---|
| US01 | Como utilizador, quero entrar com e-mail e palavra-passe, para aceder ao que o meu perfil permite | Credenciais certas entram; erradas dão mensagem clara; sem sessão a API devolve 401; recarregar a página mantém a sessão | P0 |
| US02 | Como administrador, quero criar contas, para dar acesso à equipa | Só o ADMIN acede; e-mail repetido é recusado; a resposta nunca mostra a palavra-passe | P0 |
| US03 | Como administrador, quero gerir turmas com turno, curso e classe, para organizar os alunos | Turma com código único; campos obrigatórios validados; coordenador não cria turmas (403) | P0 |
| US04 | Como coordenador, quero registar alunos numa turma, para os ter identificados | Número de processo único; turma obrigatória; edição do estado do aluno | P0 |
| US05 | Como coordenador, quero pesquisar alunos, para os encontrar depressa | Pesquisa por nome ou número sem distinguir maiúsculas; filtro por turma; resultado paginado | P0 |
| US06 | Como coordenador, quero registar uma ocorrência com vários alunos, para documentar incidentes colectivos | Sem aluno é recusada (RN01); aceita alunos de turmas diferentes (RN02); data futura recusada; descrição guardada | P0 |
| US07 | Como coordenador, quero registar testemunhas e anular ocorrências, para manter o registo correcto | Testemunha com nome e tipo; anular exige motivo; a ocorrência anulada continua visível e marcada | P1 |
| US08 | Como coordenador, quero registar medidas, para documentar decisões | Só para aluno da ocorrência (RN03); prazo não anterior à data; estado inicial pendente | P0 |
| US09 | Como coordenador, quero actualizar o estado da medida, para acompanhar o cumprimento | Só transições válidas; cumprida e não cumprida são finais (RN05) | P1 |
| US10 | Como coordenador, quero ver o histórico do aluno, para decidir com contexto | Ocorrências, medidas e contactos numa só lista; ordem do mais recente; anuladas marcadas | P0 |
| US11 | Como coordenador, quero registar encarregados e contactos, para saber quem foi contactado | Encarregado ligado a vários alunos; contacto com data, meio e resumo; aparece no histórico | P2 |
| US12 | Como direcção, quero um relatório por turma, para acompanhar a disciplina | Total de ocorrências por turma e medidas por estado num período; sem nomes de alunos | P2 |

## 8. Cenários de utilização

1. **Discussão no intervalo.** O coordenador regista uma ocorrência, associa os três alunos de turmas diferentes e anota o professor e o funcionário como testemunhas (US06, US07).
2. **Seguimento.** Uma semana depois, abre o histórico do aluno, vê o estado da medida e se o encarregado foi contactado (US09, US10, US11).
3. **Fim do trimestre.** A direcção pede o resumo de ocorrências por turma (US12).

## 9. Dúvidas para o coordenador

Enviar no grupo de WhatsApp, cada uma com captura de ecrã e contexto, como o enunciado pede.

- Quais são os tipos de ocorrência usados na escola (por exemplo, indisciplina, agressão, atraso)?
- Que medidas existem (advertência, suspensão, trabalho comunitário) e quem as decide?
- A direcção pode ver nomes de alunos ou só números?
- Quem mais usa a caderneta além do coordenador e da direcção (professores, secretaria)?
- Que dados do encarregado são obrigatórios (nome, telefone, parentesco)?
- Uma ocorrência pode ter interveniente que não é aluno? Como se distingue de testemunha?
- Há ocorrências graves que exigem um registo ou aprovação especial?
- Um aluno transferido ou desistente mantém o histórico visível?

## 10. Fora de âmbito nesta versão

Agendamento de reuniões, notificações e lembretes, anexos (fotografias e documentos), exportação para PDF e publicação online (valorizada, mas opcional).
