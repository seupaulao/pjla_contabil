/*
  Warnings:

  - The primary key for the `nota_fiscal` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `nota_fiscal` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - You are about to drop the column `closed_by` on the `trava_contabil` table. All the data in the column will be lost.
  - You are about to drop the column `month` on the `trava_contabil` table. All the data in the column will be lost.
  - You are about to drop the column `year` on the `trava_contabil` table. All the data in the column will be lost.
  - Added the required column `ano` to the `trava_contabil` table without a default value. This is not possible if the table is not empty.
  - Added the required column `mes` to the `trava_contabil` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "trava_contabil" DROP CONSTRAINT "trava_contabil_closed_by_fkey";

-- AlterTable
ALTER TABLE "nota_fiscal" DROP CONSTRAINT "nota_fiscal_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "nota_fiscal_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "trava_contabil" DROP COLUMN "closed_by",
DROP COLUMN "month",
DROP COLUMN "year",
ADD COLUMN     "ano" INTEGER NOT NULL,
ADD COLUMN     "mes" INTEGER NOT NULL;
