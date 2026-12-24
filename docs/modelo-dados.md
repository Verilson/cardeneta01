
# Modelo de Dados do Sistema

## 1. Introdução

Este documento apresenta a identificação das principais entidades do sistema Caderneta Digital do Coordenador de Turno, os seus relacionamentos e as respectivas cardinalidades.

A modelação tem como objectivo organizar os dados necessários para gerir utilizadores, alunos, encarregados de educação, ocorrências escolares e medidas aplicadas.

## 2. Identificação das Entidades

| Entidade | Descrição |
|---|---|
| Utilizador | Representa os utilizadores que acedem ao sistema. |
| Aluno | Armazena os dados dos alunos. |
| Encarregado | Armazena os dados dos encarregados de educação. |
| AlunoEncarregado | Associa alunos aos respectivos encarregados. |
| Ocorrencia | Regista as ocorrências escolares. |
| OcorrenciaAluno | Associa uma ocorrência aos alunos envolvidos. |
| Medida | Regista as medidas aplicadas aos alunos envolvidos numa ocorrência. |
| Participante | Regista os intervenientes e testemunhas de uma ocorrência. |
| TipoOcorrencia | Representa os tipos de ocorrências. |
| Turno | Representa os turnos escolares. |
| Curso | Representa os cursos existentes. |
| Classe | Representa as classes escolares. |

## 3. Identificação dos Perfis de Utilizadores

Os seguintes perfis são considerados na análise funcional do sistema:

- **ADMIN:** responsável pela gestão de dados gerais, como turnos, cursos e classes.
- **Coordenador de Turno:** responsável pelo registo e acompanhamento das ocorrências, medidas e consulta de relatórios.
- **Professor/Funcionário:** pode apresentar queixas e participar como testemunha.
- **Aluno:** pode consultar ocorrências em que esteja envolvido e acompanhar o seu estado.
- **Encarregado de Educação:** pode consultar as ocorrências relacionadas com os seus educandos.

A implementação destes perfis deverá ser confirmada com os requisitos de autenticação e autorização.

## 4. Relacionamentos e Cardinalidades

### 4.1 Aluno e Ocorrência

Um aluno pode estar associado a várias ocorrências, e uma ocorrência pode envolver vários alunos.

Para representar esta relação, utiliza-se a entidade associativa `OcorrenciaAluno`.

- Aluno: (0,N)
- OcorrenciaAluno: (1,1)
- Ocorrência: (1,N)

### 4.2 OcorrenciaAluno e Medida

Uma medida está associada a um aluno dentro de uma ocorrência específica.

- OcorrenciaAluno: (0,N)
- Medida: (1,1)

### 4.3 Aluno e Encarregado

Um aluno pode estar associado a, no máximo, dois encarregados de educação. Um encarregado pode estar associado a vários alunos.

A entidade `AlunoEncarregado` representa esta associação.

- Aluno: (0,2)
- AlunoEncarregado: (1,1)
- Encarregado: (0,N)

### 4.4 TipoOcorrencia e Ocorrência

Um tipo de ocorrência pode estar associado a várias ocorrências. Cada ocorrência está associada a um tipo.

- TipoOcorrencia: (0,N)
- Ocorrência: (1,1)

### 4.5 Ocorrência e Participante

Uma ocorrência pode possuir vários participantes, incluindo testemunhas e outros intervenientes.

- Ocorrência: (0,N)
- Participante: (1,1)

**Nota:** As cardinalidades apresentadas constituem a proposta inicial de modelação e devem ser verificadas com o schema Prisma e os requisitos aprovados.

## 5. Decisões de Modelação

1. **OcorrenciaAluno:** criada como entidade associativa para permitir que uma ocorrência envolva vários alunos e que um aluno esteja associado a várias ocorrências.
2. **Medida:** ligada a `OcorrenciaAluno`, garantindo que a medida esteja associada a um aluno envolvido na ocorrência.
3. **Anulação de ocorrência:** utilização dos campos `anuladaEm` e `motivoAnulacao`, evitando a eliminação definitiva do registo.
4. **Turno, Curso e Classe:** representados em entidades próprias.
5. **TipoOcorrencia:** representado numa entidade própria, permitindo gerir os tipos de ocorrências.
6. **Participante:** permite representar diferentes papéis e tipos de intervenientes.
7. **AlunoEncarregado:** permite associar um encarregado a vários alunos.

## 6. Regras de Negócio Consideradas

- **RN01:** uma ocorrência deve envolver pelo menos um aluno e não pode ter uma data futura.
- **RN02:** não existe restrição que impeça uma ocorrência de envolver alunos de turmas diferentes.
- **RN03:** uma medida deve estar associada a um aluno envolvido na ocorrência.
- **RN04:** a anulação de uma ocorrência deve preservar o registo original.
- **RN05:** uma medida cumprida ou não cumprida não deve ter o seu estado alterado.
- **US08:** o prazo de cumprimento de uma medida não pode ser anterior à data da sua aplicação.

## 7. Localização do Schema

A implementação do modelo de dados está prevista no ficheiro:

`backend/prisma/schema.prisma`

A estrutura definitiva deverá ser validada pela equipa durante a implementação.

## 8. Validação

A equipa deverá rever e validar:

- As entidades identificadas.
- Os relacionamentos e as cardinalidades.
- As decisões de modelação.
- A correspondência entre o modelo e os requisitos funcionais.
- A coerência com o schema Prisma.

Após a revisão, as alterações aprovadas deverão ser integradas na branch definida pela equipa.
