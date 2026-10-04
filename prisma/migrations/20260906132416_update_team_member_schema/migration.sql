-- CreateEnum
CREATE TYPE "Role" AS ENUM ('MEMBER', 'OWNER');

-- AlterTable
ALTER TABLE "TeamMember" ADD COLUMN     "role" "Role" NOT NULL DEFAULT 'MEMBER';
