/*
  Warnings:

  - You are about to drop the column `conta_id` on the `nota_fiscal` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "nota_fiscal" DROP CONSTRAINT "nota_fiscal_conta_id_fkey";

-- AlterTable
ALTER TABLE "nota_fiscal" DROP COLUMN "conta_id";
