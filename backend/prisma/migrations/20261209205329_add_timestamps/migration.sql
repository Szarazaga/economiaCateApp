-- AlterTable
ALTER TABLE "CicloLectivo" ADD COLUMN     "deletedAt" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "Grupo" ADD COLUMN     "deletedAt" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "Patrullero" ADD COLUMN     "deletedAt" TIMESTAMP(3);
