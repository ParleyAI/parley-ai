/*
  Warnings:

  - You are about to drop the column `allowedSiteUrl` on the `Product` table. All the data in the column will be lost.
  - Added the required column `allowedSiteUrl` to the `Project` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Product" DROP COLUMN "allowedSiteUrl";

-- AlterTable
ALTER TABLE "Project" ADD COLUMN     "allowedSiteUrl" TEXT NOT NULL;
