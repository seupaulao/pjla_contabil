/*
  Warnings:

  - Added the required column `referencia` to the `nota_fiscal` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "nota_fiscal" ADD COLUMN     "referencia" TEXT NOT NULL;
