-- CreateEnum
CREATE TYPE "ENVMode" AS ENUM ('DEV', 'PREVIEW', 'PRODUCTION');

-- CreateTable
CREATE TABLE "env_store" (
    "id" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "project_id" TEXT NOT NULL,
    "mode" "ENVMode" NOT NULL DEFAULT 'DEV',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "env_store_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "env_store_project_id_idx" ON "env_store"("project_id");

-- CreateIndex
CREATE UNIQUE INDEX "env_store_project_id_key" ON "env_store"("project_id");

-- AddForeignKey
ALTER TABLE "env_store" ADD CONSTRAINT "env_store_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "project"("id") ON DELETE CASCADE ON UPDATE CASCADE;
