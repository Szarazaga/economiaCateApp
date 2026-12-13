-- AlterTable
ALTER TABLE "Cuota" ADD COLUMN "deletedAt" TIMESTAMP(3);

-- DropIndex
DROP INDEX "Cuota_cicloLectivoId_mes_key";

-- CreateIndex (unique, solo filas activas)
-- Reemplaza el índice único total por uno parcial: las cuotas con soft delete
-- (deletedAt IS NOT NULL) dejan de ocupar el mes y se puede volver a crear
-- una cuota para el mismo (cicloLectivoId, mes).
CREATE UNIQUE INDEX "Cuota_cicloLectivoId_mes_key"
  ON "Cuota" ("cicloLectivoId", "mes")
  WHERE "deletedAt" IS NULL;
