/*
  Warnings:

  - Changed the type of `side` on the `Message` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "MessageSide" AS ENUM ('user', 'assistant', 'system');

-- AlterTable
ALTER TABLE "Message" DROP COLUMN "side",
ADD COLUMN     "side" "MessageSide" NOT NULL;
