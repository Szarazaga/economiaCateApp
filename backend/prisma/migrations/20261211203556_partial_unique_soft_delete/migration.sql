-- Reemplaza los índices únicos totales por índices únicos parciales.
-- Así los registros con soft delete (deletedAt IS NOT NULL) dejan de ocupar
-- el valor único y se puede volver a usar el mismo año/nombre.

-- DropIndex
DROP INDEX "CicloLectivo_anio_key";

-- DropIndex
DROP INDEX "Grupo_nombre_key";

-- CreateIndex (unique, solo filas activas)
CREATE UNIQUE INDEX "CicloLectivo_anio_key"
  ON "CicloLectivo" ("anio")
  WHERE "deletedAt" IS NULL;

-- CreateIndex (unique, solo filas activas)
CREATE UNIQUE INDEX "Grupo_nombre_key"
  ON "Grupo" ("nombre")
  WHERE "deletedAt" IS NULL;
