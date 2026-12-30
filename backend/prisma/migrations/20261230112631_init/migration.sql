-- CreateEnum
CREATE TYPE "Perfil" AS ENUM ('ADMIN', 'COORDENADOR', 'DIRECCAO');

-- CreateEnum
CREATE TYPE "EstadoUtilizador" AS ENUM ('ACTIVO', 'INACTIVO');

-- CreateEnum
CREATE TYPE "EstadoAluno" AS ENUM ('ACTIVO', 'TRANSFERIDO', 'DESISTENTE');

-- CreateEnum
CREATE TYPE "EstadoMedida" AS ENUM ('PENDENTE', 'EM_CUMPRIMENTO', 'CUMPRIDA', 'NAO_CUMPRIDA');

-- CreateEnum
CREATE TYPE "PapelParticipante" AS ENUM ('TESTEMUNHA', 'INTERVENIENTE');

-- CreateEnum
CREATE TYPE "TipoParticipante" AS ENUM ('ALUNO', 'PROFESSOR', 'FUNCIONARIO', 'OUTRO');

-- CreateTable
CREATE TABLE "Utilizador" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "perfil" "Perfil" NOT NULL,
    "estado" "EstadoUtilizador" NOT NULL DEFAULT 'ACTIVO',

    CONSTRAINT "Utilizador_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Turno" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,

    CONSTRAINT "Turno_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Curso" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,

    CONSTRAINT "Curso_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Classe" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,

    CONSTRAINT "Classe_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Turma" (
    "id" SERIAL NOT NULL,
    "codigo" TEXT NOT NULL,
    "anoLectivo" TEXT NOT NULL,
    "turnoId" INTEGER NOT NULL,
    "cursoId" INTEGER NOT NULL,
    "classeId" INTEGER NOT NULL,

    CONSTRAINT "Turma_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Aluno" (
    "id" SERIAL NOT NULL,
    "numeroProcesso" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "estado" "EstadoAluno" NOT NULL DEFAULT 'ACTIVO',
    "turmaId" INTEGER NOT NULL,

    CONSTRAINT "Aluno_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Encarregado" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "telefone" TEXT NOT NULL,

    CONSTRAINT "Encarregado_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AlunoEncarregado" (
    "alunoId" INTEGER NOT NULL,
    "encarregadoId" INTEGER NOT NULL,
    "parentesco" TEXT NOT NULL,

    CONSTRAINT "AlunoEncarregado_pkey" PRIMARY KEY ("alunoId","encarregadoId")
);

-- CreateTable
CREATE TABLE "ContactoEncarregado" (
    "id" SERIAL NOT NULL,
    "data" TIMESTAMP(3) NOT NULL,
    "meio" TEXT NOT NULL,
    "resumo" TEXT NOT NULL,
    "alunoId" INTEGER NOT NULL,
    "encarregadoId" INTEGER NOT NULL,
    "registadoPorId" INTEGER NOT NULL,

    CONSTRAINT "ContactoEncarregado_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TipoOcorrencia" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,

    CONSTRAINT "TipoOcorrencia_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Ocorrencia" (
    "id" SERIAL NOT NULL,
    "dataHora" TIMESTAMP(3) NOT NULL,
    "local" TEXT NOT NULL,
    "descricao" TEXT NOT NULL,
    "anuladaEm" TIMESTAMP(3),
    "motivoAnulacao" TEXT,
    "tipoId" INTEGER NOT NULL,
    "criadoPorId" INTEGER NOT NULL,

    CONSTRAINT "Ocorrencia_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "OcorrenciaAluno" (
    "ocorrenciaId" INTEGER NOT NULL,
    "alunoId" INTEGER NOT NULL,

    CONSTRAINT "OcorrenciaAluno_pkey" PRIMARY KEY ("ocorrenciaId","alunoId")
);

-- CreateTable
CREATE TABLE "Participante" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "tipo" "TipoParticipante" NOT NULL,
    "papel" "PapelParticipante" NOT NULL,
    "ocorrenciaId" INTEGER NOT NULL,

    CONSTRAINT "Participante_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Medida" (
    "id" SERIAL NOT NULL,
    "descricao" TEXT NOT NULL,
    "dataAplicacao" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "prazo" TIMESTAMP(3),
    "estado" "EstadoMedida" NOT NULL DEFAULT 'PENDENTE',
    "ocorrenciaId" INTEGER NOT NULL,
    "alunoId" INTEGER NOT NULL,

    CONSTRAINT "Medida_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Utilizador_email_key" ON "Utilizador"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Turno_nome_key" ON "Turno"("nome");

-- CreateIndex
CREATE UNIQUE INDEX "Curso_nome_key" ON "Curso"("nome");

-- CreateIndex
CREATE UNIQUE INDEX "Classe_nome_key" ON "Classe"("nome");

-- CreateIndex
CREATE UNIQUE INDEX "Turma_codigo_key" ON "Turma"("codigo");

-- CreateIndex
CREATE UNIQUE INDEX "Aluno_numeroProcesso_key" ON "Aluno"("numeroProcesso");

-- CreateIndex
CREATE INDEX "Aluno_nome_idx" ON "Aluno"("nome");

-- CreateIndex
CREATE UNIQUE INDEX "TipoOcorrencia_nome_key" ON "TipoOcorrencia"("nome");

-- AddForeignKey
ALTER TABLE "Turma" ADD CONSTRAINT "Turma_turnoId_fkey" FOREIGN KEY ("turnoId") REFERENCES "Turno"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Turma" ADD CONSTRAINT "Turma_cursoId_fkey" FOREIGN KEY ("cursoId") REFERENCES "Curso"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Turma" ADD CONSTRAINT "Turma_classeId_fkey" FOREIGN KEY ("classeId") REFERENCES "Classe"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Aluno" ADD CONSTRAINT "Aluno_turmaId_fkey" FOREIGN KEY ("turmaId") REFERENCES "Turma"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AlunoEncarregado" ADD CONSTRAINT "AlunoEncarregado_alunoId_fkey" FOREIGN KEY ("alunoId") REFERENCES "Aluno"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AlunoEncarregado" ADD CONSTRAINT "AlunoEncarregado_encarregadoId_fkey" FOREIGN KEY ("encarregadoId") REFERENCES "Encarregado"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ContactoEncarregado" ADD CONSTRAINT "ContactoEncarregado_alunoId_fkey" FOREIGN KEY ("alunoId") REFERENCES "Aluno"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ContactoEncarregado" ADD CONSTRAINT "ContactoEncarregado_encarregadoId_fkey" FOREIGN KEY ("encarregadoId") REFERENCES "Encarregado"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ContactoEncarregado" ADD CONSTRAINT "ContactoEncarregado_registadoPorId_fkey" FOREIGN KEY ("registadoPorId") REFERENCES "Utilizador"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Ocorrencia" ADD CONSTRAINT "Ocorrencia_tipoId_fkey" FOREIGN KEY ("tipoId") REFERENCES "TipoOcorrencia"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Ocorrencia" ADD CONSTRAINT "Ocorrencia_criadoPorId_fkey" FOREIGN KEY ("criadoPorId") REFERENCES "Utilizador"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OcorrenciaAluno" ADD CONSTRAINT "OcorrenciaAluno_ocorrenciaId_fkey" FOREIGN KEY ("ocorrenciaId") REFERENCES "Ocorrencia"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OcorrenciaAluno" ADD CONSTRAINT "OcorrenciaAluno_alunoId_fkey" FOREIGN KEY ("alunoId") REFERENCES "Aluno"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Participante" ADD CONSTRAINT "Participante_ocorrenciaId_fkey" FOREIGN KEY ("ocorrenciaId") REFERENCES "Ocorrencia"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Medida" ADD CONSTRAINT "Medida_ocorrenciaId_alunoId_fkey" FOREIGN KEY ("ocorrenciaId", "alunoId") REFERENCES "OcorrenciaAluno"("ocorrenciaId", "alunoId") ON DELETE RESTRICT ON UPDATE CASCADE;
