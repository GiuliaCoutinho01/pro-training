/*
  Warnings:

  - You are about to drop the `Usuario` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "public"."Usuario";

-- CreateTable
CREATE TABLE "public"."usuarios" (
    "id" UUID NOT NULL,
    "codigo" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "senha" TEXT NOT NULL,
    "status" BOOLEAN NOT NULL DEFAULT false,
    "auth2F" BOOLEAN NOT NULL DEFAULT false,
    "deletado" BOOLEAN NOT NULL DEFAULT false,
    "reseta_senha" BOOLEAN NOT NULL DEFAULT false,
    "tentativaSenha" INTEGER NOT NULL DEFAULT 0,
    "bloqueadoAte" TIMESTAMP(3),
    "primeiro_acesso" BOOLEAN NOT NULL DEFAULT true,
    "resetToken" TEXT,
    "resetTokenExpiresAt" TIMESTAMP(3),
    "resetTokenRequestedAt" TIMESTAMP(3),
    "tokenLogin" TEXT,
    "tokenLoginExpiresAt" TIMESTAMP(3),
    "tokenLoginCreatedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "usuarios_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."perfis_treino" (
    "id" UUID NOT NULL,
    "usuarioId" UUID NOT NULL,
    "sexo" TEXT NOT NULL,
    "idade" INTEGER NOT NULL,
    "pesoAtual" DOUBLE PRECISION NOT NULL,
    "alturaAtual" DOUBLE PRECISION NOT NULL,
    "metaDePeso" DOUBLE PRECISION NOT NULL,
    "objetivo" TEXT NOT NULL,
    "grupoMuscularFoco" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "experienciaAcademia" TEXT NOT NULL,
    "qualidadeAcademia" TEXT,
    "treinoNaSemana" INTEGER NOT NULL DEFAULT 0,
    "restricaoAlimentar" TEXT,
    "lesoes" TEXT,
    "incluirCardio" BOOLEAN NOT NULL DEFAULT false,
    "diasSemanasTreino" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "horarioTreino" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "perfis_treino_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."registros_treino" (
    "id" UUID NOT NULL,
    "usuarioId" UUID NOT NULL,
    "dataTreino" DATE NOT NULL,
    "realizado" BOOLEAN NOT NULL DEFAULT false,
    "diaSemana" TEXT NOT NULL,
    "duracao" INTEGER,
    "observacoes" TEXT,
    "intensidade" INTEGER,
    "gruposMuscularesFeitos" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "registros_treino_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "usuarios_email_key" ON "public"."usuarios"("email");

-- CreateIndex
CREATE INDEX "usuarios_email_idx" ON "public"."usuarios"("email");

-- CreateIndex
CREATE INDEX "usuarios_tokenLogin_idx" ON "public"."usuarios"("tokenLogin");

-- CreateIndex
CREATE INDEX "usuarios_resetToken_idx" ON "public"."usuarios"("resetToken");

-- CreateIndex
CREATE INDEX "usuarios_tokenLoginExpiresAt_idx" ON "public"."usuarios"("tokenLoginExpiresAt");

-- CreateIndex
CREATE UNIQUE INDEX "perfis_treino_usuarioId_key" ON "public"."perfis_treino"("usuarioId");

-- CreateIndex
CREATE INDEX "perfis_treino_usuarioId_idx" ON "public"."perfis_treino"("usuarioId");

-- CreateIndex
CREATE INDEX "registros_treino_usuarioId_idx" ON "public"."registros_treino"("usuarioId");

-- CreateIndex
CREATE INDEX "registros_treino_dataTreino_idx" ON "public"."registros_treino"("dataTreino");

-- CreateIndex
CREATE UNIQUE INDEX "registros_treino_usuarioId_dataTreino_key" ON "public"."registros_treino"("usuarioId", "dataTreino");

-- AddForeignKey
ALTER TABLE "public"."perfis_treino" ADD CONSTRAINT "perfis_treino_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "public"."usuarios"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."registros_treino" ADD CONSTRAINT "registros_treino_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "public"."usuarios"("id") ON DELETE CASCADE ON UPDATE CASCADE;
