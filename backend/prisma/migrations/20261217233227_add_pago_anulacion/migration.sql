-- CreateEnum
CREATE TYPE "EstadoDePago" AS ENUM ('Activo', 'Anulado');

-- AlterTable
ALTER TABLE "Pago" ADD COLUMN     "anuladoAt" TIMESTAMP(3),
ADD COLUMN     "anuladoPorId" TEXT,
ADD COLUMN     "estado" "EstadoDePago" NOT NULL DEFAULT 'Activo',
ADD COLUMN     "motivoAnulacion" TEXT;

-- CreateIndex
CREATE INDEX "Pago_anuladoPorId_idx" ON "Pago"("anuladoPorId");

-- AddForeignKey
ALTER TABLE "Pago" ADD CONSTRAINT "Pago_anuladoPorId_fkey" FOREIGN KEY ("anuladoPorId") REFERENCES "user"("id") ON DELETE SET NULL ON UPDATE NO ACTION;
