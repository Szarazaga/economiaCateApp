-- CreateEnum
CREATE TYPE "TipoDePago" AS ENUM ('Efectivo', 'Transferencia');

-- CreateTable
CREATE TABLE "CicloLectivo" (
    "fechaFin" TIMESTAMPTZ(3) NOT NULL,
    "fechaInicio" TIMESTAMPTZ(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "anio" INTEGER NOT NULL,

    CONSTRAINT "CicloLectivo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Cuota" (
    "mes" INTEGER NOT NULL,
    "montoConHermanos" DECIMAL(10,2) NOT NULL,
    "montoSinHermanos" DECIMAL(10,2) NOT NULL,
    "id" SERIAL NOT NULL,
    "cicloLectivoId" INTEGER NOT NULL,

    CONSTRAINT "Cuota_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DetalleDePago" (
    "montoAbonado" DECIMAL(10,2) NOT NULL,
    "pagoId" INTEGER NOT NULL,
    "id" SERIAL NOT NULL,
    "cuotaId" INTEGER NOT NULL,

    CONSTRAINT "DetalleDePago_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Grupo" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,

    CONSTRAINT "Grupo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Pago" (
    "fecha" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "id" SERIAL NOT NULL,
    "montoTotal" DECIMAL(10,2) NOT NULL,
    "patrulleroId" INTEGER NOT NULL,
    "tipoDePago" "TipoDePago" NOT NULL,

    CONSTRAINT "Pago_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Patrullero" (
    "apellido" TEXT NOT NULL,
    "grupoId" INTEGER NOT NULL,
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "tieneHermanos" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "Patrullero_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "emailVerified" BOOLEAN NOT NULL DEFAULT false,
    "image" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "user_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "session" (
    "id" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "token" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "ipAddress" TEXT,
    "userAgent" TEXT,
    "userId" TEXT NOT NULL,

    CONSTRAINT "session_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "account" (
    "id" TEXT NOT NULL,
    "accountId" TEXT NOT NULL,
    "providerId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "accessToken" TEXT,
    "refreshToken" TEXT,
    "idToken" TEXT,
    "accessTokenExpiresAt" TIMESTAMP(3),
    "refreshTokenExpiresAt" TIMESTAMP(3),
    "scope" TEXT,
    "password" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "account_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "verification" (
    "id" TEXT NOT NULL,
    "identifier" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "verification_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "CicloLectivo_anio_key" ON "CicloLectivo"("anio");

-- CreateIndex
CREATE INDEX "Cuota_cicloLectivoId_idx_c9027949" ON "Cuota"("cicloLectivoId");

-- CreateIndex
CREATE UNIQUE INDEX "Cuota_cicloLectivoId_mes_key" ON "Cuota"("cicloLectivoId", "mes");

-- CreateIndex
CREATE INDEX "DetalleDePago_cuotaId_idx_6ad29cb4" ON "DetalleDePago"("cuotaId");

-- CreateIndex
CREATE INDEX "DetalleDePago_pagoId_idx_4fe0f5a7" ON "DetalleDePago"("pagoId");

-- CreateIndex
CREATE UNIQUE INDEX "Grupo_nombre_key" ON "Grupo"("nombre");

-- CreateIndex
CREATE UNIQUE INDEX "user_email_key" ON "user"("email");

-- CreateIndex
CREATE INDEX "session_userId_idx" ON "session"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "session_token_key" ON "session"("token");

-- CreateIndex
CREATE INDEX "account_userId_idx" ON "account"("userId");

-- CreateIndex
CREATE INDEX "verification_identifier_idx" ON "verification"("identifier");

-- AddForeignKey
ALTER TABLE "Cuota" ADD CONSTRAINT "Cuota_cicloLectivoId_fkey" FOREIGN KEY ("cicloLectivoId") REFERENCES "CicloLectivo"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "DetalleDePago" ADD CONSTRAINT "DetalleDePago_cuotaId_fkey" FOREIGN KEY ("cuotaId") REFERENCES "Cuota"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "DetalleDePago" ADD CONSTRAINT "DetalleDePago_pagoId_fkey" FOREIGN KEY ("pagoId") REFERENCES "Pago"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "Pago" ADD CONSTRAINT "Pago_patrulleroId_fkey" FOREIGN KEY ("patrulleroId") REFERENCES "Patrullero"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Patrullero" ADD CONSTRAINT "Patrullero_grupoId_fkey" FOREIGN KEY ("grupoId") REFERENCES "Grupo"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "session" ADD CONSTRAINT "session_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "account" ADD CONSTRAINT "account_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
